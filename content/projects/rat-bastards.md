---
title: Rat Bastards
date: 2026-11-24
description: "A two-player Game Boy Color game for one handheld: raid a midnight kitchen, steal a rival's cheese, and get back to your den with the bag."
featured: false
github: https://github.com/alliecatowo/rat-bastards
group: creative-coding
image: /images/projects/rat-bastards/card.webp
imageAlt: "Rat Bastards title screen: a rat clutching cheese beside the logo, above a menu with Play, How to play and Options"
slug: rat-bastards
status: published
tags:
  - game
  - game-boy-color
  - multiplayer
  - pixel-art
  - chiptune
technologies:
  - C
  - GB Studio
  - GBDK
  - hUGETracker
  - PyBoy
---

**Two rats, one handheld, one bag of cheese each.**

Rat Bastards is a two-player Game Boy Color game that Allison built to be passed back and forth. On your turn you aim, pick low, medium or high power, and launch your rat across the kitchen, ricocheting off the chopping board, with one brake available mid-shot. Every rat stays where it ends up for the next turn.

![A red rat and a teal rat colliding beside player one's den, with cheese scattered across the checkered kitchen floor](/images/projects/rat-bastards/screen.webp)

*A steal in the Midnight Kitchen arena.*

## Carry it, then bank it

A bag holds three pieces of cheese. A direct closing hit steals one from a rival, and the drain empties the bag of any rat that falls in. Cheese only scores once the whole board stops: every rat inside its own den banks its bag, including a rival you pushed home. Banking six ends the game after the round is finished, and a tied high score earns another full round. An optional Quick mode puts an eight-second clock on aiming.

## Inside the cartridge

The release is a 128 KiB, CGB-only MBC5 ROM. It is a GB Studio 4.3.2 project with a project-local scene plugin written in C, which handles the physics, rules, rendering and sound effects. The same simulation module runs on the cartridge and in tests on the host computer. The music loop is an original hUGETracker score.

## What has been tested

A scripted ten-turn match, played on the release ROM through joypad input in PyBoy, ended 7–6, and its settled-state checksums matched the host simulation on every turn. Host fixtures cover the rules, including theft, pause, restart and match reset. Human two-player sessions and a run on a physical Chromatic are still pending.

## Status

Version 0.1. The [cartridge](https://github.com/alliecatowo/rat-bastards/blob/main/dist/rat_bastards.gbc) runs in a Game Boy Color emulator such as SameBoy, and there is a 36-second [gameplay trailer](https://github.com/alliecatowo/rat-bastards/blob/main/dist/rat-bastards-trailer.mp4). The source and [verification report](https://github.com/alliecatowo/rat-bastards/blob/main/verification/REPORT.md) are on [GitHub](https://github.com/alliecatowo/rat-bastards), dual-licensed MIT or Apache-2.0.
