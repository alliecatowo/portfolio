# Allison's Portfolio

<div align="center">

[![Production Deploy](https://github.com/alliecatowo/portfolio/actions/workflows/production-deploy.yml/badge.svg)](https://github.com/alliecatowo/portfolio/actions/workflows/production-deploy.yml)
[![CI](https://github.com/alliecatowo/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/alliecatowo/portfolio/actions/workflows/ci.yml)
[![Built with Nuxt](https://img.shields.io/badge/Built%20with-Nuxt%204-00DC82.svg?logo=nuxt.js)](https://nuxt.com/)
[![Managed with mise](https://img.shields.io/badge/Managed%20with-mise-FF6B6B.svg)](https://mise.jdx.dev/)
[![Code: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Content: CC BY-NC-ND 4.0](https://img.shields.io/badge/content-CC%20BY--NC--ND%204.0-lightgrey.svg)](./LICENSE-CONTENT)

**[Production](https://allisons.dev) · [Staging](https://allie-portfolio-project--staging.web.app)**

_A developer portfolio built with Nuxt 4, showcasing software engineering projects, blog posts, and WebMCP agentic browsing._

<br>

<img src="public/images/og/default.png" alt="Allison Coleman — Agent systems, developer tools, languages & runtimes (allisons.dev)" width="840">

</div>

## Quick Start

### Prerequisites

- **Node.js** 22.x or later (`mise.toml` pins Node 24)
- **pnpm** 10.x (`packageManager: pnpm@10.34.5`)
- **Git**
- (Optional) **[mise](https://mise.jdx.dev/)** for automatic tool version management

### Installation

```bash
git clone https://github.com/alliecatowo/portfolio.git
cd portfolio

pnpm install
pnpm dev
```

The application will be available at `http://localhost:3000`.

### Development Commands

```bash
pnpm dev                   # Start development server
pnpm build                 # Build for production
pnpm generate              # Generate static site
pnpm preview               # Preview production build
pnpm typecheck             # Type checking (nuxi typecheck)
pnpm lint                  # ESLint
pnpm lint:fix              # ESLint with autofix
pnpm validate:content      # Validate content/ front matter & descriptions
pnpm content:format:check  # Verify Nuxt Studio markdown round-trip formatting
```

## Tech Stack

- **Framework**: [Nuxt 4](https://nuxt.com/) with Vue 3 and TypeScript
- **Content Management**: [@nuxt/content](https://content.nuxt.com/) (SQLite-backed) + [Nuxt Studio](https://nuxt.studio/)
- **Styling**: [@nuxt/ui](https://ui.nuxt.com/) + Tailwind CSS v4
- **Media**: [@nuxt/image](https://image.nuxt.com/) with Sharp
- **Deployment**: [Firebase Hosting](https://firebase.google.com/products/hosting) with preview, staging, and live channels (plus optional Studio Cloud Function)
- **CI/CD**: GitHub Actions with content-only fast paths, Lighthouse CI, and automated preview/staging/production deploys
- **Tool Management**: [mise](https://mise.jdx.dev/) and [pnpm](https://pnpm.io/)
- **Code Quality**: ESLint, Prettier, Commitlint, and Lefthook git hooks

## Project Structure

```text
portfolio/
├── app/                # Nuxt 4 application (components, composables, layouts, pages, utils)
├── content/            # Markdown content (blog/, projects/, pages/, globals/)
├── public/             # Static assets and pre-generated images
├── server/             # Nitro server routes and utilities
├── scripts/            # Content validation, SEO, image, and WebMCP checks
├── modules/            # Custom Nuxt modules
├── .github/            # CI/CD workflows
└── firebase.json       # Firebase Hosting and Studio rewrites
```

## Features & Performance

- **Static Site Generation** with client payload extraction and strict hash-based CSP
- **File-based Content** with `@nuxt/content`, schema validation (`content.config.ts`), and Nuxt Studio support
- **WebMCP Support** tested in CI (`pnpm test:webmcp`)
- **SEO & Accessibility** via `@nuxtjs/sitemap`, `@nuxtjs/robots`, `pa11y`, `axe-core`, and Lighthouse CI (`100/100/100/100` mobile scores):

<details>
<summary>Mobile Lighthouse 100/100/100/100 &amp; Agentic Browsing 4/4 score</summary>

![PageSpeed Insights mobile score showing 100 across Performance, Accessibility, Best Practices, and SEO plus 4/4 Agentic Browsing](public/images/blog/rebuilding-my-site-after-the-webmcp-win/psi-mobile-100.png)

</details>

## Live Sites

- **Production**: https://allisons.dev (live channel — `main` branch)
- **Staging**: https://allie-portfolio-project--staging.web.app (updated by manually dispatching the staging workflow)
- **Preview**: Automatic temporary Firebase preview channels for pull requests

## CI/CD Pipeline

```text
Pull Requests  ──► Content-only fast path or full typecheck/lint + Firebase preview channel
Push to main   ──► Production deployment (site-changing paths)
Manual trigger ──► Staging deployment; production accepts an optional ref
```

## Contributing

Bug reports are the most useful contribution: open an [issue](https://github.com/alliecatowo/portfolio/issues/new/choose). For code changes, see [CONTRIBUTING.md](./CONTRIBUTING.md) for setup and CI checks. Everyone taking part is expected to follow the [Code of Conduct](./CODE_OF_CONDUCT.md), and security problems go through [private vulnerability reporting](./SECURITY.md).

## License

This repository is dual-licensed:

- **Source code** is licensed under the [MIT License](./LICENSE).
- **Content** (`content/` blog posts, project write-ups and page copy, plus personal images and media in `public/` such as photos, the avatar, project captures and OG images) is licensed under [CC BY-NC-ND 4.0](./LICENSE-CONTENT). Please don't republish or adapt the writing.

## Acknowledgments

Built with amazing open-source technologies and tools from the Vue, Nuxt, and broader web development community.
