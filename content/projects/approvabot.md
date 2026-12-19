---
title: ApprovaBot
date: 2026-12-17
description: A fail-closed GitHub Actions reviewer that ties every Claude review to the exact head and base commits and can never approve or merge. v0.2.0 RC.
featured: false
github: https://github.com/alliecatowo/claude-review-gate-action
group: agent-systems-devtools
image: /images/projects/approvabot/card.webp
imageAlt: 'An ApprovaBot review on a pull request: "ApprovaBot: 2 non-blocking findings", with the exact head SHA, what was reviewed, the CI it read, and two Should fix items linked to lines in the docs.'
slug: approvabot
status: published
tags:
  - developer-tools
  - github-actions
  - code-review
  - ai-agents
  - security
technologies:
  - Python
  - GitHub Actions
  - Claude API
  - GitHub REST API
---

**An AI reviewer that can comment on your pull request, and nothing else.**

ApprovaBot is a GitHub Actions pull request reviewer built on Claude (the repository is `claude-review-gate-action`). It reads a PR's diff, asks Claude for findings, and posts them as line comments. It is designed around what it is not allowed to do: it never checks out or runs PR code, never approves, never merges, and treats a review as valid only for the exact commits it looked at.

![An inline ApprovaBot comment on a changed Markdown line: Should fix (low maintainability), hard-coded patch limits may drift from the code, with the reasoning and a suggested fix.](/images/projects/approvabot/inline-finding.webp)

## Exact head, exact base

Every review is tied to a 40-character head SHA and base SHA. ApprovaBot checks the live PR before and after the model call, and if either commit moved in between, the result is thrown away with a specific reason code such as `HEAD_SHA_MISMATCH_POST`. It fetches the immutable compare diff, cross-checks file and line counts against the PR, and fails closed on truncated, binary or oversized patches rather than reviewing part of a change.

Findings have to be grounded. Each one must cite a changed file, a changed line and verbatim evidence from the diff at that line, or the run fails with `INVALID_FINDING_EVIDENCE`. Output is sanitized against raw HTML, external links, `@mentions`, bidi overrides and secret patterns before anything is posted.

## Privilege-separated jobs

The reusable workflow splits into preflight, review and gate jobs. Only the review job sees model credentials, and it has read-only GitHub permissions. Posting is a separate job with write access to PR comments and no model credentials. The engine is pinned by commit SHA and its source is verified against a SHA-256 digest before it runs. The `none` and `mock` providers can never produce a passing verdict.

## Quiet by default

Clean runs and informational notes produce no comment. New actionable findings land on the affected lines, and repeated findings aren't reposted. An owner can opt in to related context by listing up to three public issues or PRs on the first line of the PR body.

## Status

Prerelease: v0.1.0 (a report-only pilot) and v0.2.0-rc.1 and rc.2 were cut on December 17, 2026, the day the repo was created, across 27 commits. The repo has 290 offline `unittest` methods covering policy, diff parsing, sanitization, the comment publisher and workflow security, plus an evaluation corpus. ApprovaBot reviews pull requests in its own repo and on [PGArbor](/projects/pgarbor/). Source is on [GitHub](https://github.com/alliecatowo/claude-review-gate-action).
