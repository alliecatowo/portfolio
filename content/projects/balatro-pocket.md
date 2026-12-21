---
title: Balatro Pocket Edition
date: 2026-12-18
description: "An unofficial Game Boy fan homebrew inspired by Balatro: poker hands, jokers and card stamps across nine blinds, with color on Game Boy Color."
featured: false
github: https://github.com/alliecatowo/balatro-pocket
group: creative-coding
image: /images/projects/balatro-pocket/card.webp
imageAlt: "Balatro Pocket Edition on a Game Boy Color screen: round score 0 of 100, a High Card preview and a hand of eight playing cards"
slug: balatro-pocket
status: published
tags:
  - game
  - game-boy
  - game-boy-color
  - card-game
  - homebrew
technologies:
  - C
  - GBDK-2020
  - GNU Make
  - Python
---

**This is an unofficial fan homebrew. It is not affiliated with or endorsed by LocalThunk or Playstack.**

Balatro Pocket Edition is Allison's Game Boy homebrew inspired by Balatro, the game created by LocalThunk and published by Playstack. "Balatro" is their trademark. The code, graphics, audio and text in the project's repository are original. The ROM uses color on Game Boy Color and ModRetro Chromatic.

![The deck picker listing Classic, Foundry, Court and Eclipse decks](/images/projects/balatro-pocket/screen.webp)

*Picking a starting deck.*

## A run

Each run is three antes and nine blinds, with three different bosses drawn from a pool of eight. You pick one of twelve starting decks, draw eight cards and mark up to five to preview the poker hand before playing or discarding. Between blinds, money buys jokers for three slots; a duplicate upgrades that joker, up to level three. The Stamp Bench adds one of eight stamps to a chosen card, and the stamp stays with that card through later shuffles.

## Fitting it on a cartridge

The game is written in C with GBDK-2020 and built with Make for an MBC5 cartridge with a 64 KiB ROM and battery-backed RAM. Progress saves automatically, including the current hand and marked cards, and a leaderboard keeps the five best finished runs. A tutorial with its own practice hand and an in-game field guide explain the rules. A Python script generates the small font.

## Status

The source is on [GitHub](https://github.com/alliecatowo/balatro-pocket). The code is dual-licensed MIT or Apache-2.0.
