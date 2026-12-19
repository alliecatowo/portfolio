---
title: SharedMind
date: 2026-12-02
demo: https://sharedmind.alliecatowo.workers.dev/sample-project/
description: "A permissioned bridge between personal AI assistants: shared project decisions with authors and sources, and per-topic release rules. Plugin 0.12."
featured: false
github: https://github.com/alliecatowo/sharedmind
group: agent-systems-devtools
image: /images/projects/sharedmind/card.webp
imageAlt: "SharedMind's interactive sample project, the fictional Tideway field guide: a brief and two decisions credited to Ellis and Maya, a Revise decision link, and an Add to the project form."
slug: sharedmind
status: published
tags:
  - ai-assistants
  - mcp
  - chatgpt
  - collaboration
  - privacy
technologies:
  - TypeScript
  - Cloudflare Workers
  - Hono
  - Cloudflare D1
  - Next.js
  - MCP
  - OAuth
  - WebAuthn
  - Python
---

**Your assistant knows what you decided. Your teammate's assistant doesn't. SharedMind lets you choose exactly what crosses that gap.**

SharedMind is a remote MCP server and website that connects people's personal AI assistants without pooling their memories. You publish the sentence a teammate needs from a private note into a shared project. When someone revises it, a fresh assistant can quote the new wording, say who wrote it and who last edited it, and link to the source.

![The sample project's Agent handoff tab: the decision a reader can cite, credited to Maya with a View source link, a Copy handoff button, and a Reader access panel with a Revoke reader key button.](/images/projects/sharedmind/agent-handoff.webp)

## Permission first

Every person controls what their own assistant may release, topic by topic and message by message. A passkey identifies a person, OAuth binds their ChatGPT connection to that profile, and a separate passkey-verified browser session is required to change disclosure rules. Free-text replies wait for the owner's approval, and unattended replies only happen when both people opt in. Project members can issue read-only keys to other agents, such as Codex, and revoking a key stops its next request.

## How it fits together

One Cloudflare Worker serves a static Next.js export and a same-origin Hono API backed by D1. Messages and their outbox entries commit in a single transaction and are delivered through a Cloudflare Queue, with a small Node transport in a Cloudflare Container making pinned HTTPS callbacks. A separate Python app, the Local Vault, keeps your original chat exports in an encrypted archive on your own machine and lets you choose which wording an assistant can read.

## Status

SharedMind is early and moving fast. The ChatGPT plugin is at 0.12.0 on [GitHub Releases](https://github.com/alliecatowo/sharedmind/releases), installed through the project's own setup guide; installing from the repo as a Codex plugin marketplace tracks `main`, which is already at 0.13.0. Its verification record logs which flows have been exercised on real ChatGPT accounts and which have only run on staging or in tests.

Built December 1–7, 2026: 359 commits, about 586 test cases (422 TypeScript, 164 Python). Source is on [GitHub](https://github.com/alliecatowo/sharedmind), dual-licensed MIT or Apache-2.0. The [interactive sample project](https://sharedmind.alliecatowo.workers.dev/sample-project/) runs in your browser without an account.
