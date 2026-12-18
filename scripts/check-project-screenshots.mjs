/**
 * Standalone offline validator for project content local screenshot/media
 * references and missing alt text.
 *
 * Checks every `.md` file under `content/projects/` (both published and draft):
 *   - Frontmatter `image` (requires non-empty `imageAlt`), `ogImage`, and any
 *     nested screenshot/gallery objects or local image strings.
 *   - Markdown body inline images `![alt](path)` and reference images `![alt][ref]`.
 *   - Raw HTML `<img>` tags in the Markdown body.
 *   - MDC `::demo-video` blocks (`poster`, `mp4`, `webm`, `alt`).
 *
 * Local `/...` paths must stay inside `public/` (no `..` traversal) and exist
 * as files under `public/`. External `http(s)://` URLs skip local file
 * existence checks (no network), while still requiring non-empty alt text.
 *
 * Run: node scripts/check-project-screenshots.mjs
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { isAbsolute, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseYaml } from 'yaml'

const REPO_ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)), '..')
export const DEFAULT_PROJECTS_DIR = join(REPO_ROOT, 'content/projects')
export const DEFAULT_PUBLIC_DIR = join(REPO_ROOT, 'public')

const IMAGE_EXT_RE = /\.(?:png|jpe?g|webp|gif|svg|avif|ico)$/i
const SKIP_LOCAL_SCHEME_RE = /^(?:https?:|data:|mailto:|tel:)/i

export function splitFrontmatter(raw) {
  const match = raw.match(/^---[ \t]*\r?\n(?:([\s\S]*?)\r?\n)?---[ \t]*(?:\r?\n|$)/)
  if (!match) {
    return { data: {}, body: raw, bodyOffset: 0, frontmatterError: null }
  }
  const bodyOffset = match[0].split(/\r?\n/).length - 1
  const yamlSource = match[1] ?? ''
  try {
    const parsed = parseYaml(yamlSource)
    if (parsed === null || parsed === undefined) {
      return { data: {}, body: raw.slice(match[0].length), bodyOffset, frontmatterError: null }
    }
    if (typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {
        data: {},
        body: raw.slice(match[0].length),
        bodyOffset,
        frontmatterError: 'frontmatter must be a YAML mapping',
      }
    }
    return {
      data: parsed,
      body: raw.slice(match[0].length),
      bodyOffset,
      frontmatterError: null,
    }
  } catch (err) {
    return {
      data: {},
      body: raw.slice(match[0].length),
      bodyOffset,
      frontmatterError: `could not parse frontmatter: ${err.message}`,
    }
  }
}

export function resolveLocalAssetPath(publicDir, rawRef) {
  const clean = rawRef.split(/[?#]/)[0] ?? ''
  if (clean.startsWith('//')) {
    return {
      ok: false,
      reason: `protocol-relative asset path "${rawRef}" is not allowed; use /... or https://`,
    }
  }
  if (!clean.startsWith('/')) {
    return {
      ok: false,
      reason: `local asset path "${rawRef}" must start with / (relative to public/)`,
    }
  }

  let decoded
  try {
    decoded = decodeURIComponent(clean)
  } catch {
    return { ok: false, reason: `asset path "${rawRef}" contains invalid percent-encoding` }
  }

  if (decoded.includes('\0') || decoded.includes('\\')) {
    return { ok: false, reason: `asset path "${rawRef}" contains invalid path characters` }
  }
  if (decoded.split('/').includes('..')) {
    return { ok: false, reason: `asset path "${rawRef}" must not contain ".." traversal` }
  }

  const publicRoot = resolve(publicDir)
  const resolved = resolve(publicRoot, `.${decoded}`)
  const rel = relative(publicRoot, resolved)
  if (!rel || rel.startsWith('..') || isAbsolute(rel)) {
    return { ok: false, reason: `asset path "${rawRef}" escapes public/` }
  }

  if (!existsSync(resolved) || !statSync(resolved).isFile()) {
    return { ok: false, reason: `${rawRef} does not exist under public/` }
  }

  return { ok: true, resolved }
}

export function maskCodeInBody(body) {
  const lines = body.split(/\r?\n/)
  const out = []
  let activeFence = null

  for (const line of lines) {
    if (activeFence) {
      out.push('')
      const closeMatch = line.match(/^[ ]{0,3}(`{3,}|~{3,})[ \t]*$/)
      if (
        closeMatch &&
        closeMatch[1][0] === activeFence.char &&
        closeMatch[1].length >= activeFence.len
      ) {
        activeFence = null
      }
      continue
    }

    const openMatch = line.match(/^[ ]{0,3}(`{3,}|~{3,})(.*)$/)
    if (openMatch) {
      const char = openMatch[1][0]
      const info = openMatch[2] ?? ''
      if (char !== '`' || !info.includes('`')) {
        activeFence = { char, len: openMatch[1].length }
        out.push('')
        continue
      }
    }

    // Mask inline code spans while preserving line count and whether alt text had non-space content
    const masked = line.replace(/(`+)([^`]*)\1/g, (m, _ticks, inner) =>
      inner.trim() ? '_'.repeat(m.length) : ' '.repeat(m.length)
    )
    out.push(masked)
  }

  return out
}

function isEscapedAt(str, index) {
  let backslashes = 0
  for (let i = index - 1; i >= 0 && str[i] === '\\'; i--) {
    backslashes++
  }
  return backslashes % 2 === 1
}

export function extractMarkdownImagesFromLine(line) {
  const images = []
  let i = 0

  while (i < line.length - 1) {
    if (line[i] === '!' && line[i + 1] === '[' && !isEscapedAt(line, i)) {
      let j = i + 2
      let bracketDepth = 1
      while (j < line.length && bracketDepth > 0) {
        if (line[j] === '\\' && j + 1 < line.length) {
          j += 2
          continue
        }
        if (line[j] === '[') bracketDepth++
        else if (line[j] === ']') bracketDepth--
        j++
      }

      if (bracketDepth !== 0) {
        i += 2
        continue
      }

      const alt = line.slice(i + 2, j - 1)

      if (line[j] === '(') {
        let k = j + 1
        while (k < line.length && (line[k] === ' ' || line[k] === '\t')) k++

        let target = null
        let closed = false

        if (line[k] === '<') {
          k++
          const start = k
          while (k < line.length && line[k] !== '>') {
            if (line[k] === '\\' && k + 1 < line.length) {
              k += 2
              continue
            }
            k++
          }
          if (k < line.length && line[k] === '>') {
            target = line.slice(start, k)
            k++
          }
        } else {
          const start = k
          let parenDepth = 0
          while (k < line.length) {
            const ch = line[k]
            if (ch === '\\' && k + 1 < line.length) {
              k += 2
              continue
            }
            if (ch === '(') parenDepth++
            else if (ch === ')') {
              if (parenDepth === 0) break
              parenDepth--
            } else if (ch === ' ' || ch === '\t') {
              break
            }
            k++
          }
          if (parenDepth === 0) {
            target = line.slice(start, k)
          }
        }

        if (target !== null) {
          while (k < line.length && (line[k] === ' ' || line[k] === '\t')) k++
          const quote = line[k]
          if (quote === '"' || quote === "'" || quote === '(') {
            const closeChar = quote === '(' ? ')' : quote
            k++
            while (k < line.length && line[k] !== closeChar) {
              if (line[k] === '\\' && k + 1 < line.length) {
                k += 2
                continue
              }
              k++
            }
            if (k < line.length && line[k] === closeChar) k++
            while (k < line.length && (line[k] === ' ' || line[k] === '\t')) k++
          }
          if (line[k] === ')') closed = true
        }

        if (closed) {
          images.push({ kind: 'inline', alt, target })
          i = k + 1
          continue
        }
      } else if (line[j] === '[') {
        let k = j + 1
        while (k < line.length && line[k] !== ']') {
          if (line[k] === '\\' && k + 1 < line.length) {
            k += 2
            continue
          }
          k++
        }
        if (k < line.length && line[k] === ']') {
          const label = line.slice(j + 1, k)
          const ref = (label || alt).trim().toLowerCase()
          images.push({ kind: 'reference', alt, ref })
          i = k + 1
          continue
        }
      }
    }

    i++
  }

  return images
}

export function extractReferenceDefinitions(maskedLines) {
  const defs = new Map()
  for (const line of maskedLines) {
    const m = line.match(
      /^[ ]{0,3}\[([^\]]+)\]:[ \t]*<?([^\s>]+)>?(?:[ \t]+(?:"[^"]*"|'[^']*'|\([^)]*\)))?[ \t]*$/
    )
    if (!m) continue
    const key = m[1].trim().toLowerCase()
    if (!defs.has(key)) defs.set(key, m[2])
  }
  return defs
}

function parseInlineMdcAttrs(attrText) {
  const props = {}
  const re = /([a-zA-Z_][\w-]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"']+))/g
  for (const m of attrText.matchAll(re)) {
    props[m[1]] = m[2] ?? m[3] ?? m[4] ?? ''
  }
  return props
}

export function extractDemoVideoBlocks(maskedLines) {
  const blocks = []

  for (let idx = 0; idx < maskedLines.length; idx++) {
    const line = maskedLines[idx]
    const blockOpen = line.match(/^(:{2,})demo-video[ \t]*$/)
    if (blockOpen) {
      const lineNum = idx + 1
      if (idx + 1 < maskedLines.length && /^---[ \t]*$/.test(maskedLines[idx + 1])) {
        let endIdx = idx + 2
        while (endIdx < maskedLines.length && !/^---[ \t]*$/.test(maskedLines[endIdx])) {
          endIdx++
        }
        if (endIdx < maskedLines.length) {
          const yamlText = maskedLines.slice(idx + 2, endIdx).join('\n')
          try {
            const parsed = parseYaml(yamlText)
            blocks.push({
              line: lineNum,
              props: parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {},
              yamlError: null,
            })
          } catch (err) {
            blocks.push({
              line: lineNum,
              props: {},
              yamlError: `could not parse ::demo-video props: ${err.message}`,
            })
          }
          idx = endIdx
          continue
        }
      }
      blocks.push({ line: lineNum, props: {}, yamlError: null })
      continue
    }

    const inlineRe = /(?:^|[^:]):+demo-video\{([^}]*)\}/g
    for (const m of line.matchAll(inlineRe)) {
      blocks.push({
        line: idx + 1,
        props: parseInlineMdcAttrs(m[1]),
        yamlError: null,
      })
    }
  }

  return blocks
}

export function extractHtmlImages(maskedLines) {
  const joined = maskedLines.join('\n')
  const imgs = []
  for (const m of joined.matchAll(/<img\b([^>]*?)\/?>/gi)) {
    const attrs = m[1] ?? ''
    const line = joined.slice(0, m.index).split('\n').length
    const srcMatch = attrs.match(/\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i)
    const altMatch = attrs.match(/\balt\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/i)
    const src = srcMatch ? (srcMatch[1] ?? srcMatch[2] ?? srcMatch[3] ?? '') : null
    const alt = altMatch ? (altMatch[1] ?? altMatch[2] ?? altMatch[3] ?? '') : null
    imgs.push({ line, src, alt })
  }
  return imgs
}

function isPlainObject(value) {
  return (
    Boolean(value) &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    !(value instanceof Date)
  )
}

export function validateProjectFile(
  filePath,
  { publicDir = DEFAULT_PUBLIC_DIR, rootDir = REPO_ROOT } = {}
) {
  const relFile = relative(rootDir, filePath)
  const displayFile = !relFile.startsWith('..') && !isAbsolute(relFile) ? relFile : filePath
  const raw = readFileSync(filePath, 'utf8')
  const { data, body, bodyOffset, frontmatterError } = splitFrontmatter(raw)
  const issues = []

  const report = (field, message) => {
    issues.push({ file: displayFile, field, message })
  }

  const checkAssetRef = (field, rawValue) => {
    if (typeof rawValue !== 'string') {
      report(field, 'must be a string path or URL')
      return
    }
    const v = rawValue.trim()
    if (!v) {
      report(field, 'asset path must not be empty')
      return
    }
    if (SKIP_LOCAL_SCHEME_RE.test(v)) return
    const res = resolveLocalAssetPath(publicDir, v)
    if (!res.ok) report(field, res.reason)
  }

  const checkAltText = (field, value, contextLabel) => {
    if (typeof value !== 'string' || !value.trim()) {
      report(field, `missing or empty alt text for ${contextLabel}`)
    }
  }

  if (frontmatterError) {
    report('frontmatter', frontmatterError)
  }

  if (data.image !== undefined && data.image !== null) {
    checkAssetRef('image', data.image)
    checkAltText('imageAlt', data.imageAlt, 'frontmatter image')
  }

  if (data.ogImage !== undefined && data.ogImage !== null) {
    checkAssetRef('ogImage', data.ogImage)
  }

  const walkFrontmatter = (value, path) => {
    if (Array.isArray(value)) {
      value.forEach((item, index) => walkFrontmatter(item, [...path, String(index)]))
      return
    }
    if (isPlainObject(value)) {
      const handledKeys = new Set()
      const hasMediaRef =
        (value.src !== undefined && value.src !== null) ||
        (value.image !== undefined && value.image !== null)

      if (hasMediaRef) {
        for (const mediaKey of ['src', 'image']) {
          if (value[mediaKey] !== undefined && value[mediaKey] !== null) {
            checkAssetRef([...path, mediaKey].join('.'), value[mediaKey])
            handledKeys.add(mediaKey)
          }
        }
        const altVal =
          typeof value.alt === 'string' && value.alt.trim()
            ? value.alt
            : typeof value.imageAlt === 'string' && value.imageAlt.trim()
              ? value.imageAlt
              : ''
        if (!altVal) {
          const altField = 'imageAlt' in value ? 'imageAlt' : 'alt'
          report([...path, altField].join('.'), `missing or empty alt text for ${path.join('.')}`)
        }
        handledKeys.add('alt')
        handledKeys.add('imageAlt')
      }

      for (const [k, child] of Object.entries(value)) {
        if (!handledKeys.has(k)) walkFrontmatter(child, [...path, k])
      }
      return
    }
    if (typeof value === 'string') {
      const trimmed = value.trim()
      const cleanPath = trimmed.split(/[?#]/)[0] ?? ''
      if (IMAGE_EXT_RE.test(cleanPath) && !/\s/.test(trimmed)) {
        checkAssetRef(path.join('.'), trimmed)
      }
    }
  }

  for (const [key, value] of Object.entries(data)) {
    if (key === 'image' || key === 'imageAlt' || key === 'ogImage') continue
    walkFrontmatter(value, [key])
  }

  if (body) {
    const maskedLines = maskCodeInBody(body)
    const refDefs = extractReferenceDefinitions(maskedLines)

    maskedLines.forEach((line, index) => {
      const field = `line ${bodyOffset + index + 1}`
      for (const img of extractMarkdownImagesFromLine(line)) {
        checkAltText(field, img.alt, 'markdown image')
        if (img.kind === 'inline') {
          checkAssetRef(field, img.target)
        } else {
          const target = refDefs.get(img.ref)
          if (!target) {
            report(field, `undefined markdown image reference "[${img.ref}]"`)
          } else {
            checkAssetRef(field, target)
          }
        }
      }
    })

    for (const htmlImg of extractHtmlImages(maskedLines)) {
      const field = `line ${bodyOffset + htmlImg.line}`
      if (htmlImg.src === null) {
        report(field, '<img> tag is missing src attribute')
      } else {
        checkAssetRef(field, htmlImg.src)
      }
      checkAltText(field, htmlImg.alt, '<img> tag')
    }

    for (const block of extractDemoVideoBlocks(maskedLines)) {
      const field = `line ${bodyOffset + block.line}`
      if (block.yamlError) {
        report(field, block.yamlError)
        continue
      }
      for (const assetKey of ['poster', 'mp4', 'webm']) {
        if (block.props[assetKey] !== undefined && block.props[assetKey] !== null) {
          checkAssetRef(`${field} (${assetKey})`, block.props[assetKey])
        }
      }
      checkAltText(`${field} (alt)`, block.props.alt, '::demo-video')
    }
  }

  return { file: displayFile, issues }
}

export function validateProjectsDirectory({
  projectsDir = DEFAULT_PROJECTS_DIR,
  publicDir = DEFAULT_PUBLIC_DIR,
  rootDir = REPO_ROOT,
} = {}) {
  const files = readdirSync(projectsDir, { recursive: true, encoding: 'utf8' })
    .filter(rel => rel.endsWith('.md'))
    .map(rel => join(projectsDir, rel))
    .filter(file => statSync(file).isFile())
    .sort()

  const issues = []
  for (const file of files) {
    const res = validateProjectFile(file, { publicDir, rootDir })
    issues.push(...res.issues)
  }

  return { filesChecked: files.length, issues }
}

export function formatIssue(issue) {
  return `${issue.file}${issue.field ? `:${issue.field}` : ''}: ${issue.message}`
}

export function main(argv = process.argv.slice(2)) {
  let projectsDir = DEFAULT_PROJECTS_DIR
  let publicDir = DEFAULT_PUBLIC_DIR

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '-h' || arg === '--help') {
      console.log(
        'Usage: node scripts/check-project-screenshots.mjs [--projects-dir <dir>] [--public-dir <dir>]'
      )
      return 0
    }
    if (arg === '--projects-dir' && argv[i + 1]) {
      projectsDir = resolve(argv[++i])
    } else if (arg === '--public-dir' && argv[i + 1]) {
      publicDir = resolve(argv[++i])
    } else {
      console.error(`Unknown or incomplete argument: ${arg}`)
      return 2
    }
  }

  if (!existsSync(projectsDir) || !statSync(projectsDir).isDirectory()) {
    console.error(`Projects directory not found: ${projectsDir}`)
    return 2
  }
  if (!existsSync(publicDir) || !statSync(publicDir).isDirectory()) {
    console.error(`Public directory not found: ${publicDir}`)
    return 2
  }

  const { filesChecked, issues } = validateProjectsDirectory({ projectsDir, publicDir })
  if (issues.length) {
    console.error(
      `Project screenshot validation failed (${issues.length} problem${issues.length === 1 ? '' : 's'}):\n`
    )
    for (const issue of issues) {
      console.error(`  ${formatIssue(issue)}`)
    }
    return 1
  }

  console.log(`Project screenshots OK: ${filesChecked} project files checked`)
  return 0
}

const isDirectRun =
  Boolean(process.argv[1]) && resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isDirectRun) {
  process.exit(main())
}
