---
title: Nothing Left to Claim
date: 2026-11-25
description: "An original Game Boy Color game about a year at the coat check beneath a club in Vesper: 54 playable shifts on a 1 MiB cartridge. v1.0.0."
featured: false
github: https://github.com/alliecatowo/nothing-left-to-claim
group: creative-coding
image: /images/projects/nothing-left-to-claim/card.webp
imageAlt: "A frame from the gameplay trailer: Ella, a smiling visitor with auburn hair, at the HERE, FOR NOW coat check on Day 01, asking whether her coat can hang beside the ash-rose one."
slug: nothing-left-to-claim
status: published
tags:
  - game
  - game-boy-color
  - pixel-art
  - narrative
  - chiptune
technologies:
  - C
  - GBDK-2020
  - Python
  - PyBoy
  - Binjgb
---

**A year at a coat check, on a cartridge.**

Nothing Left to Claim is an original Game Boy Color game. You play Ren, who works the coat check beneath a club called HERE, FOR NOW in the city of Vesper. You check belongings in and out, choose what to say across the counter, and take what you actually keep back to Ren's flat. The year runs from Day 1 to Day 365 across 54 playable shifts: fourteen recurring visitors bring 44 separately tracked belongings to a sixteen-hook rack.

The [1.0 release](https://github.com/alliecatowo/nothing-left-to-claim/releases/tag/v1.0.0) has the `.gbc` ROM, a three-minute official [story trailer](https://github.com/alliecatowo/nothing-left-to-claim/releases/download/v1.0.0/Nothing.Left.to.Claim.-.Official.Story.Trailer.mp4) and a separate [gameplay trailer](https://github.com/alliecatowo/nothing-left-to-claim/releases/download/v1.0.0/Nothing.Left.to.Claim.-.Official.Gameplay.Trailer.mp4). Load the ROM in any Game Boy Color emulator to play.

![A Game Boy Color screen titled The Rent Stub: a weekly-rent slip for Ren, Room 6, with a brass key, and the choices Label the bell or Tie it to the key.](/images/projects/nothing-left-to-claim/rent-stub.webp)

## Custody, not inventory

The game is built around who holds what. Every item has a ticket, a hook and an outcome, and the counter log lets you trace any slip back to its current hook. Coats can carry pocket keepsakes; noticing them changes what a guest says at pickup. At home, Ren's flat has a box, a travel bag with four slots, a radio tuner, notes Ren has kept and a seven-minute dawn sequence at the window. Decisions carry forward: a hold placed on Day 71 can be settled on Day 78, and the final shift on Day 365 leads into a short playable epilogue with four possible final moments.

## On real hardware constraints

It is a 1 MiB, CGB-only MBC5 cartridge with an 8 KiB battery save, written in standalone C with GBDK-2020. The save code keeps two independently committed SRAM copies, so an interrupted save falls back to the healthy one, and the current save format imports versions 1 through 7. The four-channel score and sound effects are original. The rooms, belongings and inventory icons are drawn at native resolution; the visitors' portraits began as ImageGen character studies and were finished as hand-edited indexed cels for the Game Boy Color screen.

## Tested by playing it

The regression suite drives the actual ROM in PyBoy. Nine first-chapter playthroughs and five full campaign routes run through Day 365, cold-booting from saves along the way, while targeted scenarios fill all sixteen hooks, check all 59 inspection views and interrupt saves at awkward moments. A separate audio test plays the cartridge mixer in isolation. Physical-cartridge checks (screen readability, speaker levels, save retention) are still pending.

## Status

v1.0.0, released November 25, 2026. The source, build instructions and test notes are on [GitHub](https://github.com/alliecatowo/nothing-left-to-claim), dual-licensed MIT or Apache-2.0.
