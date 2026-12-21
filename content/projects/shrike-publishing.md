---
title: Shrike Publishing
date: 2025-08-30
demo: https://shrike-publishing.vercel.app
description: "A Nuxt 4 site for Shrike Publishing, a tabletop RPG company: Markdown content that can be edited in Nuxt Studio, built from the repo and hosted on Vercel."
featured: false
github: https://github.com/alliecatowo/shrike-publishing
group: earlier-work
image: /images/projects/shrike-publishing/card.webp
imageAlt: "The Shrike Publishing home page: the studio name and introduction above Play the Games and Read the Stories buttons"
seo:
  title: "Shrike Publishing: Nuxt site for an RPG studio"
  description: "A Nuxt 4 site for Shrike Publishing, a tabletop RPG company: Markdown content that can be edited in Nuxt Studio, built from the repo and hosted on Vercel."
slug: shrike-publishing
status: published
tags:
  - nuxt
  - vue
  - cms
  - markdown
  - publishing
  - tabletop
  - rpg
  - vercel
technologies:
  - Nuxt.js
  - Vue.js
  - TypeScript
  - Tailwind CSS
  - Nuxt Content
  - Vercel
---

*The website for a tabletop role-playing game company.*

## Overview

The Shrike Publishing site presents the company's games, stories, artwork and announcements. It is built with **Nuxt 4**, **Vue 3**, **TypeScript** and **Tailwind CSS**, and deployed to Vercel.

## Editing without code

Pages are Markdown files in the repo, edited through **Nuxt Studio**. Saving in Studio commits to GitHub, and Vercel rebuilds and redeploys the site. The repo includes a content editing guide written for non-developers and a handoff guide for whoever maintains it next.

## Under the hood

- **Nuxt Content** builds the Markdown into a SQLite database that the pages query, so there is no separate CMS or database service to run.
- Static pages and game pages are prerendered; the Studio and API routes are server-rendered.
- A small server route sends newsletter signups to [Loops](https://loops.so/).
- A migration script converts story pages scraped from the earlier Squarespace site into Markdown.
