---
title: PGArbor
date: 2026-10-15
description: "PostgreSQL without the server: a pre-alpha, single-file, branch-native Rust database tested against a pinned, real PostgreSQL 18.6."
featured: false
github: https://github.com/alliecatowo/pgarbor
group: languages-runtimes
image: /images/projects/pgarbor/card.webp
imageAlt: "Terminal session with the pgarbor CLI: creating dev.pga, adding a notes table with two rows, branching feature from main, inserting a third row on the branch, and counting 3 rows on feature and 2 on main."
slug: pgarbor
status: published
tags:
  - database
  - postgresql
  - embedded
  - branching
  - pre-alpha
technologies:
  - Rust
  - PostgreSQL wire protocol
  - WebAssembly
  - C ABI
  - Python
  - Node.js
---

**PostgreSQL without the server.**

PGArbor is a single-file, branch-native relational database written in Rust. It aims to behave like PostgreSQL 18, and it checks that claim by running the same tests against a pinned, real PostgreSQL 18.6.

**It is pre-alpha.** The SQL engine, wire server and CLI are experimental, PostgreSQL compatibility is incomplete, and nothing is published to crates.io, npm or PyPI. Use disposable data.

## One file, many branches

A database is one `.pga` file: a copy-on-write B+tree with a dual superblock and crash recovery. Branches live inside that file. You can create, rename, reset, compare and delete them, write a `.pgabranch` handle for one, or detach or export a branch into its own standalone file (using reflinks where the filesystem supports them). `pgarbor branch exec` runs a command with `DATABASE_URL` pointed at a branch, so a test suite can run against a throwaway copy of main.

The same engine is reachable several ways: an embedded Rust API, a PostgreSQL wire-protocol server (`pgarbor serve`), a psql-like `pgarbor shell`, a C ABI with a header, Python and Node bindings over that ABI, and an in-memory WebAssembly build with a browser demo.

## Compatibility measured, not claimed

The repo's harness holds about 5,800 differential test cases written from the PostgreSQL 18 docs. Their expected outputs are recorded only from a pinned PostgreSQL 18.6 container and never written by hand. Unsupported features fail with SQLSTATE `0A000` and a `pgarbor-unimplemented:` detail instead of guessing.

The October 15, 2026 baseline remains useful historical context: 2,154 of 5,837 cases passing (36.90%), with 2,476 Rust workspace tests passing. On December 20, a local baseline measured PGArbor commit `e2677ee8` against those existing PostgreSQL 18.6 recordings: 3,463/5,837 PASS (59.33%), 1,079 MISMATCH, 1,103 UNSUPPORTED, 152 BLOCKED and 40 INVALID\_CASE. The embedded comparison took 17.31 seconds on this Mac, excluding build time. This measures recorded SQL behavior through the embedded comparison harness; it does not establish live PostgreSQL wire-protocol or client compatibility. The remaining cases include unfinished behavior such as full serializable isolation, function bodies and catalog breadth. This is still pre-alpha, not full PostgreSQL parity.

## How it's built

Fifteen crates split the work: storage, a deterministic fault injector for torn writes, lost fsyncs and full disks, branches, transactions, types, catalog, parser, planner, executor, wire server, CLI, FFI and WASM. A frozen architecture contract and per-crate contracts live under `contracts/`. Since December 17, 2026, pull requests have also been reviewed by [ApprovaBot](/projects/approvabot/).

## Status

Pre-alpha. The second source snapshot, [v0.1.0-pre-alpha.2](https://github.com/alliecatowo/pgarbor/releases/tag/v0.1.0-pre-alpha.2) (December 18, 2026), fixes macOS data-safety bugs and gaps in `dump`, and runs the Rust tests on Linux and macOS in CI. It ships no binaries. The December compatibility measurement above is for a later local commit, not the source release. Dual-licensed under Apache-2.0 or MIT. Not affiliated with or endorsed by the PostgreSQL project. Source is on [GitHub](https://github.com/alliecatowo/pgarbor).
