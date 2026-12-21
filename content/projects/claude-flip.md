---
title: claude-flip
date: 2025-12-28
description: "Approve or deny Claude Code permission requests with a Flipper Zero: a C Flipper app, a Python BLE bridge, and a PermissionRequest hook that scores risk."
featured: false
github: https://github.com/alliecatowo/claude-flip
group: agent-systems-devtools
slug: claude-flip
status: draft
tags:
  - claude-code
  - hardware
  - flipper-zero
  - ble
  - hooks
technologies:
  - C
  - Python
  - Bluetooth LE
  - bleak
  - Flipper Zero
  - Claude Code
---

## Overview

claude-flip routes Claude Code permission requests to a Flipper Zero. When Claude Code wants to run a command or edit a file, the Flipper vibrates and shows the request with a risk label, and a D-pad press allows or denies it.

## How it works

- **Flipper app (C)**: uses the Flipper's BLE serial profile, shows the request, and sends back one letter for allow, deny, always allow or always deny.
- **Python bridge**: a `PermissionRequest` hook labels the request LOW, MED, HIGH or CRIT (shell commands are parsed, so `curl ... | bash` is caught), sends it over BLE with [bleak](https://github.com/hbldh/bleak) and waits up to five minutes for a button press.
- **Claude Code plugin**: registers the hook and adds slash commands to check status, test, enable, disable and toggle the risk labels.

If the Flipper can't be reached or nobody answers, the request is denied. It is a convenience gate, not a sandbox.

## Status

Early project. The pytest suite covers risk scoring, rule saving, hook decisions and retry logic without hardware; tests with a real Flipper are still manual. The [source is on GitHub](https://github.com/alliecatowo/claude-flip) under the MIT license, with [notes on the BLE lessons](https://github.com/alliecatowo/claude-flip/blob/main/docs/BLE_LESSONS_LEARNED.md).
