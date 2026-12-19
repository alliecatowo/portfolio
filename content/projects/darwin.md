---
title: darwin
date: 2026-08-29
description: "Work in progress: a self-improving layer for coding-agent harnesses (memory, dream, distill), shipped first as an opencode plugin, and benchmarked against itself on SWE-bench."
featured: false
github: https://github.com/alliecatowo/claude-code-darwin
group: agent-systems-devtools
image: /images/projects/darwin/card.webp
imageAlt: "Terminal output of darwin's B1 benchmark table: vanilla and darwin both resolve 22 of 30 tasks, with darwin using 24% fewer tokens, 43% less time and 27% less cost."
seo:
  description: A work-in-progress self-improving layer for coding-agent harnesses (memory, dream, distill), shipped as an opencode plugin and benchmarked on SWE-bench.
  title: "darwin: a self-improving layer for coding agents"
slug: darwin
status: published
tags:
  - ai-agents
  - coding-agents
  - memory
  - evaluation
  - plugin
  - work-in-progress
technologies:
  - TypeScript
  - Bun
  - SQLite
  - BM25
  - opencode
  - SWE-bench
  - Podman
---

**Can a coding agent get better at a codebase just by working in it?**

darwin is a work in progress. It takes the self-evolution ideas from Xiaomi's [MiMo-Code](https://github.com/XiaomiMiMo/MiMo-Code) and rebuilds them as a plugin rather than a fork, so they can sit on top of an existing agent harness. The repo is named for Claude Code, which is the second target; the first, and the only one built so far, is an [opencode](https://opencode.ai) plugin.

## Three loops

Allison's design doc starts by going through every MiMo-Code feature and deciding what to keep, cut or replace with something the host already does. What's left is three loops:

- **Remember**: persistent project and global memory, plus a searchable index of past sessions, fed back into context.
- **Reflect**: a "dream" pass that checks memory against what actually happened in past sessions and consolidates it, and a "distill" pass that turns repeated work into skills.
- **Act better**: the skills it has learned, found again quickly when they're relevant.

The skills corpus is adapted from MiMo-Code under its MIT license, with attribution in the repo.

## Measuring it, including when it loses

Most of the work is on the `harness-eval` branch, and it's mostly measurement: the same model and harness with darwin on and off, graded by actually running SWE-bench tests. The results are mixed, and the write-up says so.

- On a chain of the first 30 SWE-bench Lite Django tasks, run in order in one fixed workspace with a single model, both arms solved 22 of 30. The darwin arm used 24% fewer tokens, 43% less time and 27% less money.
- On cold-start single issues it made no difference.
- On a larger overnight matrix across several repos (288 paired runs), darwin cost 138% more overall. It helped on SymPy and Matplotlib and hurt on Django. The cause, written up in the repo: about 300 lines of memory were being injected into every turn whether or not they were relevant, while the search index sat unused. The last commits switch to retrieving only memory that matches the task.

![darwin's benchmark book on the harness-eval branch: the night matrix of 576 tasks, pooled +138% cost, and a per-repo table where darwin hurts on django, helps on matplotlib, is a wash on scikit-learn and helps a lot on sympy.](/images/projects/darwin/night-matrix.webp)

*The night-matrix table from the repo's benchmark book, losses included.*

## Status

Work in progress, built over three days at the end of August 2026 (23 commits, most of them on the evaluation branch). The Claude Code version hasn't been built. The [source is on GitHub](https://github.com/alliecatowo/claude-code-darwin), under the MIT license. The skills install as a Claude Code plugin (skills only, the harness port isn't built): run `/plugin marketplace add alliecatowo/claude-code-darwin`, then `/plugin install darwin@darwin`.
