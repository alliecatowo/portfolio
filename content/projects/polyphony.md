---
title: Polyphony
date: 2026-05-15
description: "Polyphony turns GitHub Project issues into isolated, autonomous Codex runs: an Elixir/OTP orchestrator derived from OpenAI's Symphony."
featured: false
github: https://github.com/alliecatowo/polyphony
group: agent-systems-devtools
image: /images/projects/polyphony/card.webp
imageAlt: The Patches pull request list on GitHub, showing merged pull requests opened between August 30 and September 1, 2026
slug: polyphony
status: published
tags:
  - agents
  - orchestration
  - github
  - developer-tools
  - automation
technologies:
  - Elixir
  - OTP
  - Phoenix LiveView
  - GitHub GraphQL API
  - GitHub Apps
  - Codex App Server
  - systemd
---

**Manage the work instead of supervising the coding agents.**

Polyphony turns project work into isolated, autonomous implementation runs. It is a GitHub implementation of the orchestration spec from OpenAI's [Symphony](https://github.com/openai/symphony), and it is derived from Symphony's code: watch tracker work, give each issue its own workspace, run a Codex agent in it, validate the outcome and hand off through a pull request.

## Why GitHub is the tracker

Issues, Project fields, labels, milestones, pull requests, reviews, checks and merge state are already where the code lives, so orchestration state and engineering state sit in one place. It also avoids Linear's free-tier limits under high-volume agent work. Each run keeps a plan, run log, decisions, evidence and handoff under `docs/issues/<issue-id>/` in the repo.

The repo ships a language-agnostic `SPEC.md`, so you can have a coding agent build your own implementation, and an Elixir reference service that polls GitHub, runs Codex App Server in each workspace and takes its policy from a versioned `WORKFLOW.md`.

## A run against Patches

In late August 2026 Allison pointed it at [Patches](/projects/patches/). An audit of the run dated August 29 records about 33 minutes spent repeatedly exhausting GitHub's GraphQL quota, because quota errors turned into worker failures and retries that got around the rate-limit circuit breaker. The work that followed, August 30 to September 1, added a shared rate-limit gate, tighter token and turn budgets, isolated Codex config and sockets per worker, atomic worker slots, restart recovery and a systemd watchdog.

Polyphony branches opened 28 pull requests against Patches between August 30 and September 1, and 20 of them merged. That runtime work is on the [`feat/patches-autonomous-runtime`](https://github.com/alliecatowo/polyphony/tree/feat/patches-autonomous-runtime) branch and is not merged into main.

![Merged pull request 471 on Patches, from the branch agent/polyphony-\_459, describing token use observed during a live Polyphony run](/images/projects/polyphony/pr.webp)

*One of those pull requests.*

## Status

An engineering preview for trusted environments, under Apache-2.0. Credit for the spec design and the code it started from goes to OpenAI and Symphony's authors.
