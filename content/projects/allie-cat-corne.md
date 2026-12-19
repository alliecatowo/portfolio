---
title: Allie Cat Corne (ZMK Firmware)
date: 2026-04-16
description: "ZMK firmware for a mislabeled AliExpress Corne: pins recovered from the factory UF2, and a TPS43 touchpad brought up over a BLE split."
featured: false
github: https://github.com/alliecatowo/allie-cat-corne
group: hardware-homelab
slug: allie-cat-corne
status: draft
tags:
  - keyboard
  - firmware
  - zmk
  - split-keyboard
  - corne
  - touchpad
  - reverse-engineering
technologies:
  - ZMK
  - Zephyr RTOS
  - Devicetree
  - nRF52840
  - I2C
  - Bluetooth LE
  - Python
  - GitHub Actions
---

**A Corne that said it was a Sofle, a touchpad that wouldn't talk, and the firmware that fixed both.**

Allison's wireless AliExpress Corne has a Nice!Nano v2 in each half and an Azoteq TPS43 touchpad on the right. The stock firmware calls it "Sofle\_RGB", and the PCB's row and column pins don't match the standard Corne shield, so the standard ZMK config doesn't work on it.

## Reading the pins out of the factory firmware

Zephyr compiles devicetree into C structs, so the UF2 holds no devicetree to decompile. `tools/extract_pins.py` rebuilds a flat image from the UF2 blocks, finds the GPIO port device structs, follows references to them back to `gpio_dt_spec` arrays, and maps the nRF pins to pro-micro numbers. The ZMK config is built around the pin map recovered from the factory backups.

## Getting the touchpad to talk

Several problems were stacked: swapped RDY and reset pins; a driver that waits less time after reset than the chip needs (fixed by leaving the reset line out); no forwarding of input from the peripheral half to the central over BLE; and shield overlays in a directory the build silently ignored. That last one was the real blocker: the driver's name appeared in the CI log 0 times before the move and 26 after. Then the X axis came out mirrored, which is now flipped in the driver settings.

One more lesson: a DFU reboot resets the microcontroller but not the touchpad chip, so both halves need a power cycle after every flash.

## Status

Movement, tap-click, press-and-hold and two-finger scroll were working in April 2026. CI builds the firmware, tagged releases attach the UF2 files, and a DFU-serial flasher gets around Macs that block USB mass storage. The October 2026 release, which pins the touchpad driver to a commit, has not yet been re-flashed on hardware.
