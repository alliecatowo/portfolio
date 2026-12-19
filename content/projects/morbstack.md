---
title: Morbstack
date: 2026-08-02
description: "A native macOS Docker Desktop alternative: stock upstream dockerd in one Virtualization.framework VM, a Rust PID 1, and a SwiftUI app. v0.1.1-m0 prerelease."
docs: https://alliecatowo.github.io/morbstack/
featured: false
github: https://github.com/alliecatowo/morbstack
group: agent-systems-devtools
image: /images/projects/morbstack/card.webp
imageAlt: Morbstack's dark macOS Images view with nginx:alpine selected, showing four images and two container references.
seo:
  title: "Morbstack: a native macOS Docker Desktop alternative"
  description: "A native macOS Docker Desktop alternative: stock upstream dockerd in one Virtualization.framework VM, a Rust PID 1, and a SwiftUI app. v0.1.1-m0 prerelease."
slug: morbstack
status: published
tags:
  - developer-tools
  - macos
  - containers
  - docker
  - virtualization
  - mcp
technologies:
  - Swift
  - SwiftUI
  - Rust
  - Virtualization.framework
  - Docker Engine
  - vsock
  - MCP
  - Kubernetes
---

**The Docker you wish Docker shipped.**

Morbstack is a native macOS app for Apple Silicon that runs the upstream Docker Engine. Instead of reimplementing Docker, it downloads the static `dockerd`, `containerd`, `runc`, `docker` CLI, Compose and Buildx binaries, pins them by hash, and runs them unmodified in one Linux VM on Apple's Virtualization.framework. Everything around the engine is custom: a Rust PID 1 in the guest, a Swift host daemon, the `morb` CLI and a SwiftUI app, with no account and no Electron.

Morbstack is at milestone M0. The current Apple Silicon prerelease, `v0.1.1-m0` (December 18, 2026), needs macOS 26 or later. It is ad-hoc signed and not notarized. Install it with Homebrew, take the ZIP from [GitHub Releases](https://github.com/alliecatowo/morbstack/releases), or build from source:

```sh
brew install --cask alliecatowo/tap/morbstack
```

## How it fits together

The Swift host daemon owns the VM and relays the Docker socket over vsock. Inside the guest, `morbinit` (a static Rust PID 1) sets up networking, the data disk, VirtioFS mounts at matching macOS paths, split DNS for `host.docker.internal`, and Rosetta for amd64 images before supervising stock `dockerd`.

Port publishing originally carried a 174-line patch to Moby so `docker run -P` could allocate ports on the Mac. A refactor on August 4, 2026 deleted it: `dockerd` now starts with `--userland-proxy-path` pointed at `morbinit`, leasing published ports back to macOS through a hook upstream already ships. The engine stays byte-for-byte upstream.

![Morbstack's dark macOS Containers view showing four containers, including storefront and web-preview.](/images/projects/morbstack/containers.webp)

## A way out, and a careful way in for agents

Leaving is a first-class command. `morb migrate --to` copies images and volumes out to Docker Desktop, Colima, OrbStack or any socket and verifies each copy, while the Migration screen shows a read-only plan before anything moves.

`morb mcp` lets an AI agent drive containers, built from a design doc premise: "assume the caller can be influenced by input it did not originate." It is read-only by default, every mutating tool goes through one permission-group check where deny wins, and calls are written to a redacted audit log. A test pins the ungated tool list by name so a new tool registered without a group fails CI.

## How it was built

The initial build landed about 490 commits over six days (August 2 to 7, 2026) with four specialized agents: an engine developer, a macOS developer, a parity tester and a taste reviewer. Development included a live parity audit and a "truthfulness pass" to rewrite docs whose claims had outrun the code.

Source is on [GitHub](https://github.com/alliecatowo/morbstack) and documentation is on the [Morbstack docs site](https://alliecatowo.github.io/morbstack/). There are more screenshots and recordings in the [gallery](https://github.com/alliecatowo/morbstack/tree/main/docs/gallery). Apache-2.0 licensed; not affiliated with Docker or OrbStack, despite the name.
