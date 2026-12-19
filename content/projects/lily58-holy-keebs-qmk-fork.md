---
title: Lily58 HolyKeebs QMK Fork
date: 2025-08-30
description: A QMK fork that brings Vial to the HolyKeebs Lily58 tree, keeps its trackball, touchpad and trackpoint drivers, and ships prebuilt firmware built in CI.
featured: false
github: https://github.com/alliecatowo/allie-cat-keeb-vial
group: hardware-homelab
image: /images/keyboards/keyboards-collection-1.jpg
imageAlt: A Lily58 split keyboard in a pink case with grey and navy keycaps, a red trackpoint on the left half and a square touchpad module between the halves
seo:
  title: Lily58 HolyKeebs QMK fork with Vial support
  description: A QMK fork that brings Vial to the HolyKeebs Lily58 tree, keeps its trackball, touchpad and trackpoint drivers, and ships prebuilt firmware built in CI.
slug: lily58-holy-keebs-qmk-fork
status: published
tags:
  - keyboard
  - firmware
  - qmk
  - vial
  - split-keyboard
  - lily58
  - holykeebs
  - trackball
  - touchpad
  - open-source
technologies:
  - C
  - QMK
  - Vial
  - GitHub Actions
---

## Overview

I love split boards and pointing modules, but the Holykeebs QMK tree lagged behind on **Vial** support.
So I forked it, integrated Vial cleanly, kept **all** of Holykeebs’ pointer drivers (trackball, touchpad, trackpoint), and layered on **automation**: CI builds, release artifacts, and versioned tags. The result is Vial firmware for the Lily58. The first prebuilt release (v0.1.0) is a pre-release: it covers a trackball + TPS43 pair and hasn't been flashed on hardware yet.

---

## Problem

- Holykeebs’ excellent pointer stack lived on an older QMK base → **no modern Vial**.
- New users had to compile locally, pick flags, and hope nothing broke.
- Release management was manual and fragile.

---

## Solution

A maintained fork that backports and wires **Vial** into the Holykeebs tree while preserving device support, plus a production-style delivery pipeline.

**What I built**

- **Vial core integration** (protocol, keycodes, defs, `.vil`) with **VIA compatibility** kept intact.
- **Automated GitHub Actions**: build the trackball + TPS43 pair, attach it to tagged releases, regenerate the Azoteq call graph and keep a changelog.
- **Memory footprint tuning** for RP2040 targets (Vial + pointers without blowing flash).
- **Build script** for common combos (dual devices, left/right halves, debug vs release).
- **Prebuilt firmware** so non-devs can drag-and-drop `.uf2` and go.

---

## Features

- ✅ **Full Vial** (real-time config, no reflashing)
- ✅ **Holykeebs pointing devices**
  - Pimoroni RGB trackball
  - Azoteq IQS5xx TPS43 touchpad
  - PS/2 trackpoint
  - Dual-pointer configs
- ✅ **VIA compatible** (for folks who prefer VIA)
- ✅ **Automated builds & releases** (Actions)
- ✅ **Debug + standard firmware flavors** (debug builds from source)

![A Graphviz call graph of the Azoteq IQS5xx touchpad driver, from azoteq\_iqs5xx\_init and azoteq\_iqs5xx\_get\_report down to the I2C register reads and writes.](/images/projects/lily58-holy-keebs-qmk-fork/azoteq-callgraph.webp)

*CI regenerates this call graph for the Azoteq touchpad driver, one of the HolyKeebs pointer drivers the fork keeps.*

---

## Architecture

| Layer            | What it does                                               |
| ---------------- | ---------------------------------------------------------- |
| **QMK fork**     | Holykeebs drivers + Vial backport + memory optimizations   |
| **Build system** | Make targets + `build.py` options for side/device variants |
| **CI/CD**        | GitHub Actions: build matrix → artifacts → release tagging |
| **Docs**         | Repo README + Holykeebs docs links + usage recipes         |

---

## Developer UX (why this matters)

- **One-click firmware**: grab the right `.uf2` from Releases and flash both halves.
- **Real-time tuning**: open Vial → edit layers, macros, pointer settings live.
- **Predictable releases**: tag `vX.Y.Z` → CI builds the release pair and publishes it.
- **Portable**: no local toolchain for the released trackball + TPS43 pair; other pointer setups need a local build.

---

## Impact

- Made advanced **pointer + split** setups accessible to non-compilers.
- Reduced “it doesn’t detect in Vial” support churn by naming each build for its pointing device.
- Standardized release hygiene for a niche but passionate hardware community.

---

## Reflection

Firmware should be **pleasant**. This project treats keyboard firmware like a real product: reproducible builds, versioned releases, crisp docs, and room to tinker. It’s also a fun intersection of embedded constraints, UX, and CI discipline.

---

## Tech Stack

**QMK (forked), Vial, VIA, RP2040 targets, GitHub Actions, Python build scripts**

---

## Links

- 🛍️ [Holykeebs Store](https://holykeebs.com)
- 📖 [Holykeebs Docs](https://docs.holykeebs.com)
