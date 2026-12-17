---
title: We had a whole spec for a movie app. We built Daggler.
author: Allison Coleman
category: dev
date: 2026-12-17
description: We left the hackathon with a GitHub Actions plugin and a demo I wish we could’ve redone. After the hackathon I redid the demo.
featured: false
ogImage: /images/og/daggler.png
published: true
slug: we-had-a-whole-spec-for-a-movie-app
tags:
  - chatgpt
  - github-actions
  - hackathon
---

By [Allison Coleman](https://www.linkedin.com/in/allie-cat/)

The night before Built for ChatGPT, [Skye Welch](https://www.linkedin.com/in/skye-w-756a3a251/) and I had a spec for a movie app. We left the hackathon with a GitHub Actions plugin and a demo I wish we could’ve redone.

After the hackathon I redid the demo. Here’s [what we submitted](https://cerebralvalley.ai/e/openai-built-for-chatgpt-sf-hackathon/hackathon/gallery/80), and here’s [the cut I wish we’d had that day](https://alliecatowo.github.io/daggler/plugin/#demo-heading).

:daggler-walkthrough

## Apparently we needed to plan more

Which is a pretty funny thing to say looking back through my planning docs. One of the early ideas was a music editor inside ChatGPT. You could change the bass line yourself, then ask ChatGPT to change the drums and leave your bass line alone. By the night before the event, there was a whole spec for Marquee, where you’d save a movie and get a heads-up when you could actually watch it.

I still think Marquee would’ve been really useful for people who run Jellyfin servers and the people who use them. But what if the judges had never heard of Jellyfin or the `*arr` stack? We could’ve spent half our demo explaining how all those tools fit together before anyone got to see why Marquee mattered. I also wanted to be careful about what we could confidently share and build on in a public submission.

So we pivoted during the hackathon. We’d already burned time bouncing between ideas, and at that point I really wanted to get moving.

We landed on bringing [Daggler](https://github.com/alliecatowo/daggler), an existing project of mine, into ChatGPT. And yes, Daggler is a stupid name. AI named it. It was already called that, so here we are lol.

We went with GPT Sol for the design because we were worried Astra would burn through our usage. The first pass didn’t use ChatGPT’s native components. It felt flat and crowded at the same time, with too many panels competing for attention. It looked very vibe-coded to me.

I’d ask for a tweak and get that specific tweak, but the rest of the design still had the same problem. On this project, the back-and-forth ate up more usage than we’d meant to save, plus time we really didn’t have. I’d start with Astra for the design pass next time.

## Minutes to spare

We ran out of time to finish the build and the demo we wanted. With minutes to spare, I hit record and did a quick screen recording of what worked. I made that recording myself, with no AI involved in producing it. It was underwhelming.

I knew how much time we had left. There was no way I was going to get a polished take, record a voiceover, edit it all together and publish it in those last few minutes.

What I wish we’d decided earlier was what someone would see us do on screen. I think that would’ve saved us a few rounds of design and implementation. Even having time to walk through the demo once and record a second take would’ve helped.

## After the hackathon, I wanted to see the click

I went back through my screen recording. I wanted a walkthrough of the actual product inside ChatGPT. I also wanted to squeeze pretty much everything we’d built into the short cut. Which is how you end up having to decide exactly how long somebody needs to look at a graph before you start clicking around in it.

Making the new demo took a long time. Astra drove the walkthrough inside ChatGPT and captured the footage. I used ElevenLabs for the narration.

Skye worked on the workspace and graph selection. I pushed for a graph with several jobs on screen, big enough to read, and for the recording to show what happens when you pick one. If I click a job and ask ChatGPT about *this*, the job ID and workflow location go with my question. I can also select the exact line of YAML I mean.

Then there’s the part where we deliberately broke CI. We ran a synthetic workflow on GitHub with `exit 1` in a shell step. In the new cut you can see the exact attempt, the step that failed and the exit code in its log. Daggler can open the workflow at the commit that ran, even if I’ve changed the file since.

At [44 seconds](https://alliecatowo.github.io/daggler/plugin/assets/graph-demo-hd.mp4#t=44), you can read the change in the first private draft. The step used to fail every time. Now it checks whether the fixture’s status is `ready`. If it isn’t ready, I still want that step to fail. That’s why I wanted the diff to sit on screen long enough to read.

I wanted people to see the editor work, too. In the recording, Astra adds a shell step called `Report outcome`, adds a `Summary` job after `Package`, then removes it. The graph goes back to four jobs. I’d wanted to show drag reordering. The cut shows `Move Up`. You also see `actionlint` run and the draft reopen for a final look at the diff. Saving that draft leaves GitHub untouched. We’d need another run to know whether CI passes.

It took several rounds of editing before I published the [finished video](https://alliecatowo.github.io/daggler/plugin/#demo-heading). I pushed for tighter cuts, clearer audio, captions and both our names in the credits. I really wish we’d had those 90 seconds on hackathon day. They took a hell of a lot longer than 90 seconds to make.

Next time I’d start with a question I can answer by pointing at the screen. What should still fail after we’ve fixed the workflow? If we’d known we wanted someone watching to be able to answer that, we’d have known exactly which lines they needed to see.

If you want to poke around, [try the interactive example](https://alliecatowo.github.io/daggler/plugin/#walkthrough). It’s a different failure, and you can work through it without connecting GitHub.
