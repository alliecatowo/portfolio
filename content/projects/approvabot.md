---
title: ApprovaBot
date: 2026-12-17
description: "A hosted GitHub App that runs Claude Code on each pull request and leaves a review that counts: it approves, or asks for changes."
featured: false
github: https://github.com/alliecatowo/approvabot
group: agent-systems-devtools
image: /images/projects/approvabot/card.webp
imageAlt: "A GitHub review by approvabot requesting changes: 4 issues on 8 files, with an Important finding about an unpatched copy path and a smaller Nit."
slug: approvabot
status: published
tags:
  - developer-tools
  - github-app
  - code-review
  - ai-agents
  - security
technologies:
  - TypeScript
  - GitHub Apps
  - Claude Code
  - Vercel Functions
  - Vercel Sandbox
---

**A pull request reviewer whose verdict counts.**

ApprovaBot is a GitHub App that runs Claude Code's own `/code-review` on a pull request and posts the result as `approvabot[bot]`. If it finds nothing important, it approves. If it does, it requests changes. On a branch that requires a review, that verdict decides whether the pull request can merge.

![An inline ApprovaBot comment on a changed line of Rust, marked Nit: a per-frame check builds the whole selection string, with a suggested cheaper call.](/images/projects/approvabot/inline-finding.webp)

*One of the inline comments from a real review on [a Glassy pull request](https://github.com/alliecatowo/glassy/pull/111). The same review requested changes, because the fix for a crash had missed a second copy path.*

## Nothing custom in the review

There is no prompt of its own, config file or finding cap. ApprovaBot runs the built-in review, on Claude Sonnet 5.5, over the pull request's commits, so it reads the repository and follows its `CLAUDE.md` and `REVIEW.md` the way it would on a developer's machine. Inline comments go on the changed lines, and anything that doesn't fit a line goes in the review body.

It reviews same-repository pull requests when they are opened, pushed to, reopened or marked ready. Drafts and forks are skipped, and `@approvabot review` runs it again. A push gets a fresh review, the bot's approval of an older commit is dismissed, and findings that are still open count without being posted twice. A run that errors, times out or is superseded submits no review, so a failure never turns into an approval.

## A sandbox with nothing to steal

The webhook lands on a Vercel function, which starts a throwaway Vercel Sandbox microVM. The sandbox clones the pull request and runs Claude Code with read and search access only: no edits and no web. It holds no credentials. Its network proxy adds a read-only token for that one repository during the clone and a short-lived Claude token during the review, so neither the pull request's code nor the agent can read them. The function, not the sandbox, posts the review.

## Status

ApprovaBot began on December 17, 2026 as a [GitHub Actions reviewer](https://github.com/alliecatowo/claude-review-gate-action) that could only comment. A day later it became a hosted App, and then its reviews started counting. It reviews pull requests across Allison's repositories, including [this site](https://github.com/alliecatowo/portfolio), [PGArbor](/projects/pgarbor/) and [Glassy](/projects/glassy/). The [hosted App's source](https://github.com/alliecatowo/approvabot) is on GitHub under MIT or Apache-2.0; the change that lets its reviews count is still in an [open pull request](https://github.com/alliecatowo/approvabot/pull/25).
