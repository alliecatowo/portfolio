---
title: Knowledge Doc
date: 2026-12-04
demo: https://knowledge-doc.alliecatowo.workers.dev
description: "An AI documentation maintainer for GitHub: it finds guides that contradict each other or the code and proposes cited fixes as pull requests. Preview."
docs: https://knowledge-doc.alliecatowo.workers.dev/docs/
featured: false
github: https://github.com/alliecatowo/knowledge-doc
group: agent-systems-devtools
image: /images/projects/knowledge-doc/card.webp
imageAlt: "Knowledge Doc's landing page: \"An AI maintainer for your docs.\" in large type on a dark indigo hero, with a Sign up free with GitHub button."
slug: knowledge-doc
status: published
tags:
  - developer-tools
  - documentation
  - github-app
  - ai
  - mcp
technologies:
  - TypeScript
  - Cloudflare Workers
  - Hono
  - Cloudflare D1
  - Workers AI
  - React
  - Vite
  - GitHub Apps
  - MCP
  - Playwright
---

**Docs rot one merged pull request at a time. Knowledge Doc reads them like a reviewer would and asks which instruction readers should actually follow.**

Knowledge Doc is a GitHub App and CLI that maintains documentation. Its AI editor reads a guide alongside the pages it links to and the source code it describes, finds instructions that disagree, and proposes a correction with citations to the exact lines. A maintainer decides what happens next: a supported correction can become a draft pull request, and nothing merges on its own.

## The policy lives in the repo

What the app may touch is set by `docs-maintenance.yaml`, a versioned policy committed alongside the code. It defines the source and documentation paths, protected files, the review schedule and pull request rules, and the hosted workspace shows which version of the policy it assessed. The same file drives the local tools, so a team can try it without signing up for anything.

## Local first

The standalone `doc-maintain` CLI (Node 24) checks a staged change against the last commit and reports the affected passage next to the supporting code, with JSON and SARIF output, guarded local fixes, Git hooks and a stdio MCP server for agents. A pinned GitHub Actions workflow runs the same check on pull requests with read-only access. The repo ships a fixture that builds a two-commit repository where a TypeScript function gains a required argument while its reference page still shows the old signature.

![Terminal output of doc-maintain check on the repository's drift fixture: one finding, the documented createClient signature in docs/api-reference.md is out of date, followed by doc-maintain explain listing the doc line and the old and new declarations in src/client.ts as evidence.](/images/projects/knowledge-doc/cli-check.webp)

*The CLI run against the repo's own drift fixture: a function gained a `token` argument and the reference page didn't.*

## The hosted workspace

Signing in with GitHub gives a documentation map of the repository's pages, headings and links, a Reviews history, and a Findings inbox where each citation opens its passage at the reviewed commit. Reviews run on an included Workers AI model by default. From the same workspace, an administrator can deploy a private documentation site from the default branch that checks each reader's repository access and rebuilds as changes merge.

## Status

This is a preview, not a finished product. The CLI ships as GitHub prereleases (`v0.1.0-preview.1` through `.8`), and the hosted app is open for free evaluation while production checkout stays closed. The repo's own release record says independent accuracy and usability evaluation is still pending, and it documents the model's misses alongside its hits.

Built December 4–6, 2026: 15 commits, 274 test cases across the engine, CLI, API, web app and scripts. Apache-2.0. Source on [GitHub](https://github.com/alliecatowo/knowledge-doc); docs and sign-up at [knowledge-doc.alliecatowo.workers.dev](https://knowledge-doc.alliecatowo.workers.dev/docs/).
