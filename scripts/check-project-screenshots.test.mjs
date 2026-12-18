/**
 * Offline regression tests for `scripts/check-project-screenshots.mjs`.
 *
 * Run:
 *   node --test scripts/check-project-screenshots.test.mjs
 *   node scripts/check-project-screenshots.test.mjs
 */
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, it } from 'node:test'
import {
  DEFAULT_PROJECTS_DIR,
  DEFAULT_PUBLIC_DIR,
  extractMarkdownImagesFromLine,
  formatIssue,
  main,
  resolveLocalAssetPath,
  validateProjectFile,
  validateProjectsDirectory,
} from './check-project-screenshots.mjs'

function createFixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'project-screenshots-test-'))
  const projectsDir = join(root, 'content/projects')
  const publicDir = join(root, 'public')
  mkdirSync(projectsDir, { recursive: true })
  mkdirSync(publicDir, { recursive: true })
  t.after(() => rmSync(root, { recursive: true, force: true }))

  const addAsset = relPath => {
    const clean = relPath.replace(/^\/+/, '')
    const full = join(publicDir, clean)
    mkdirSync(join(full, '..'), { recursive: true })
    writeFileSync(full, 'stub')
    return full
  }

  const addProject = (name, content) => {
    const full = join(projectsDir, name)
    mkdirSync(join(full, '..'), { recursive: true })
    writeFileSync(full, content, 'utf8')
    return full
  }

  return { root, projectsDir, publicDir, addAsset, addProject }
}

describe('project screenshot and alt-text validator', () => {
  it('accepts valid frontmatter, markdown, reference, HTML, and ::demo-video media', t => {
    const fx = createFixture(t)
    fx.addAsset('/images/projects/demo/card.webp')
    fx.addAsset('/images/og/demo.png')
    fx.addAsset('/images/projects/demo/shot(1).webp')
    fx.addAsset('/images/projects/demo/with space.png')
    fx.addAsset('/images/projects/demo/ref-shot.webp')
    fx.addAsset('/images/projects/demo/html-shot.webp')
    fx.addAsset('/images/projects/demo/clip-poster.webp')
    fx.addAsset('/images/projects/demo/clip.mp4')
    fx.addAsset('/images/projects/demo/clip.webm')

    const file = fx.addProject(
      'demo.md',
      [
        '---',
        'title: Demo',
        'status: published',
        'image: /images/projects/demo/card.webp?v=2#hero',
        'imageAlt: Main card screenshot of the Demo dashboard.',
        'ogImage: /images/og/demo.png',
        'screenshots:',
        '  - src: /images/projects/demo/with%20space.png',
        '    alt: Settings panel showing toggles.',
        '---',
        '',
        '![Dashboard [live] view](/images/projects/demo/shot(1).webp "Dashboard")',
        '',
        '![Reference view][ref-id]',
        '',
        '![Remote CDN badge](https://example.invalid/unreachable-offline.png)',
        '',
        '<img src="/images/projects/demo/html-shot.webp" alt="Inline HTML screenshot" />',
        '',
        '::demo-video',
        '---',
        'alt: Recording of command palette filtering actions.',
        'poster: /images/projects/demo/clip-poster.webp',
        'mp4: /images/projects/demo/clip.mp4',
        'webm: /images/projects/demo/clip.webm',
        '---',
        '::',
        '',
        '::demo-video{poster="/images/projects/demo/clip-poster.webp" alt="Inline MDC clip"}',
        '',
        '```md',
        '![](/images/projects/demo/does-not-exist.png)',
        '<img src="/missing.png">',
        '```',
        '',
        'Example inline code `![](/missing-inline.png)` should be ignored.',
        '',
        '[ref-id]: /images/projects/demo/ref-shot.webp',
        '',
      ].join('\n')
    )

    const res = validateProjectFile(file, { publicDir: fx.publicDir, rootDir: fx.root })
    assert.deepEqual(res.issues, [])
  })

  it('allows projects without any image fields (e.g. CLI tools)', t => {
    const fx = createFixture(t)
    const file = fx.addProject(
      'cli-tool.md',
      [
        '---',
        'title: CLI Tool',
        'status: published',
        '---',
        '',
        'Pure terminal tool with no screenshots yet.',
        '',
      ].join('\n')
    )

    const res = validateProjectFile(file, { publicDir: fx.publicDir, rootDir: fx.root })
    assert.deepEqual(res.issues, [])
  })

  it('flags missing local frontmatter image, missing ogImage, and directory paths', t => {
    const fx = createFixture(t)
    mkdirSync(join(fx.publicDir, 'images/projects/dir-only'), { recursive: true })

    const file = fx.addProject(
      'broken-fm.md',
      [
        '---',
        'title: Broken FM',
        'status: published',
        'image: /images/projects/missing/card.webp',
        'imageAlt: Screenshot that is missing from disk.',
        'ogImage: /images/og/missing.png',
        'screenshots:',
        '  - src: /images/projects/dir-only',
        '    alt: Points at directory instead of a file.',
        '---',
        '',
      ].join('\n')
    )

    const res = validateProjectFile(file, { publicDir: fx.publicDir, rootDir: fx.root })
    assert.equal(res.issues.length, 3)
    assert.equal(res.issues[0].field, 'image')
    assert.match(res.issues[0].message, /does not exist/)
    assert.equal(res.issues[1].field, 'ogImage')
    assert.match(res.issues[1].message, /does not exist/)
    assert.equal(res.issues[2].field, 'screenshots.0.src')
    assert.match(res.issues[2].message, /does not exist/)
  })

  it('rejects relative paths, protocol-relative URLs, path traversal, and bad encoding', t => {
    const fx = createFixture(t)
    fx.addAsset('/secret.png')

    assert.equal(resolveLocalAssetPath(fx.publicDir, 'images/card.webp').ok, false)
    assert.equal(resolveLocalAssetPath(fx.publicDir, '//cdn.example/card.webp').ok, false)
    assert.equal(resolveLocalAssetPath(fx.publicDir, '/images/../../secret.png').ok, false)
    assert.equal(resolveLocalAssetPath(fx.publicDir, '/images/../secret.png').ok, false)
    assert.equal(resolveLocalAssetPath(fx.publicDir, '/images/%E0%A4%A.png').ok, false)
    assert.equal(resolveLocalAssetPath(fx.publicDir, '/images/a\\b.png').ok, false)
    assert.equal(resolveLocalAssetPath(fx.publicDir, '/secret.png').ok, true)
  })

  it('requires non-empty imageAlt for published, draft, external, and nested images', t => {
    const fx = createFixture(t)
    fx.addAsset('/images/projects/draft/card.webp')

    const draftMissingAlt = fx.addProject(
      'draft.md',
      [
        '---',
        'title: Draft Project',
        'status: draft',
        'image: /images/projects/draft/card.webp',
        'imageAlt: "   "',
        '---',
        '',
      ].join('\n')
    )

    const externalNoAlt = fx.addProject(
      'external.md',
      [
        '---',
        'title: External Image',
        'status: published',
        'image: https://example.invalid/card.png',
        'screenshots:',
        '  - image: https://example.invalid/extra.png',
        '    imageAlt: ""',
        '---',
        '',
      ].join('\n')
    )

    const draftRes = validateProjectFile(draftMissingAlt, {
      publicDir: fx.publicDir,
      rootDir: fx.root,
    })
    assert.equal(draftRes.issues.length, 1)
    assert.equal(draftRes.issues[0].field, 'imageAlt')

    const externalRes = validateProjectFile(externalNoAlt, {
      publicDir: fx.publicDir,
      rootDir: fx.root,
    })
    assert.equal(externalRes.issues.length, 2)
    assert.equal(externalRes.issues[0].field, 'imageAlt')
    assert.equal(externalRes.issues[1].field, 'screenshots.0.imageAlt')
  })

  it('reports body markdown, reference, and HTML image issues with exact file line numbers', t => {
    const fx = createFixture(t)
    fx.addAsset('/images/projects/body/ok.webp')

    const file = fx.addProject(
      'body-errors.md',
      [
        '---', // line 1
        'title: Body Errors', // line 2
        'status: published', // line 3
        '---', // line 4
        '![](/images/projects/body/ok.webp)', // line 5: empty alt
        '![   ](https://example.invalid/ext.png)', // line 6: whitespace alt on external image
        '![Good alt](/images/projects/body/missing.webp)', // line 7: missing file
        '![Valid ref][known]', // line 8: valid reference image
        '![][known]', // line 9: empty alt on reference image
        '![Orphan ref][unknown]', // line 10: undefined reference
        '<img src="/images/projects/body/missing-html.webp">', // line 11: missing src file + missing alt
        '<img src="/images/projects/body/ok.webp" alt="   ">', // line 12: whitespace alt
        '', // line 13
        '[known]: /images/projects/body/ok.webp', // line 14
        '',
      ].join('\n')
    )

    const res = validateProjectFile(file, { publicDir: fx.publicDir, rootDir: fx.root })
    const formatted = res.issues.map(formatIssue)

    assert.equal(formatted.length, 8)
    assert.match(formatted[0], /body-errors\.md:line 5: missing or empty alt text/)
    assert.match(formatted[1], /body-errors\.md:line 6: missing or empty alt text/)
    assert.match(formatted[2], /body-errors\.md:line 7: .*does not exist/)
    assert.match(formatted[3], /body-errors\.md:line 9: missing or empty alt text/)
    assert.match(formatted[4], /body-errors\.md:line 10: undefined markdown image reference/)
    assert.match(formatted[5], /body-errors\.md:line 11: .*does not exist/)
    assert.match(formatted[6], /body-errors\.md:line 11: missing or empty alt text/)
    assert.match(formatted[7], /body-errors\.md:line 12: missing or empty alt text/)
  })

  it('catches whitespace alt on HTML <img> and missing ::demo-video assets or alt', t => {
    const fx = createFixture(t)
    fx.addAsset('/images/projects/vid/ok.webp')

    const file = fx.addProject(
      'video-and-html.md',
      [
        '---',
        'title: Video and HTML',
        '---',
        '<img src="/images/projects/vid/ok.webp" alt="   ">',
        '::demo-video',
        '---',
        'poster: /images/projects/vid/missing-poster.webp',
        'mp4: /images/projects/vid/missing.mp4',
        'webm: /images/projects/vid/missing.webm',
        'alt: ""',
        '---',
        '::',
        '::demo-video{poster="/images/projects/vid/ok.webp"}',
        '',
      ].join('\n')
    )

    const res = validateProjectFile(file, { publicDir: fx.publicDir, rootDir: fx.root })
    assert.equal(res.issues.length, 6)
    assert.equal(res.issues[0].field, 'line 4')
    assert.equal(res.issues[1].field, 'line 5 (poster)')
    assert.equal(res.issues[2].field, 'line 5 (mp4)')
    assert.equal(res.issues[3].field, 'line 5 (webm)')
    assert.equal(res.issues[4].field, 'line 5 (alt)')
    assert.equal(res.issues[5].field, 'line 13 (alt)')
  })

  it('handles escaped brackets in extractMarkdownImagesFromLine', () => {
    const imgs = extractMarkdownImagesFromLine(
      '\\![escaped](/nope.png) ![alt \\[1\\]](/images/ok.webp)'
    )
    assert.equal(imgs.length, 1)
    assert.equal(imgs[0].target, '/images/ok.webp')
  })

  it('CLI main() returns 0 on valid fixtures, 1 on failures, and 2 on invalid args', t => {
    const fx = createFixture(t)
    fx.addAsset('/images/ok.webp')
    fx.addProject(
      'ok.md',
      '---\ntitle: OK\nimage: /images/ok.webp\nimageAlt: Valid image\n---\n'
    )

    assert.equal(main(['--projects-dir', fx.projectsDir, '--public-dir', fx.publicDir]), 0)
    assert.equal(main(['--unknown-flag']), 2)

    fx.addProject('bad.md', '---\ntitle: Bad\nimage: /images/missing.webp\n---\n')
    assert.equal(main(['--projects-dir', fx.projectsDir, '--public-dir', fx.publicDir]), 1)
  })

  it('validates all real project files in content/projects offline without errors', () => {
    const res = validateProjectsDirectory({
      projectsDir: DEFAULT_PROJECTS_DIR,
      publicDir: DEFAULT_PUBLIC_DIR,
    })
    assert.ok(res.filesChecked >= 19, `expected >= 19 project files, saw ${res.filesChecked}`)
    assert.deepEqual(res.issues.map(formatIssue), [])
  })
})
