+++
title = "Animated Mermaid Diagrams for Google Docs"
date = "2026-12-25"
draft = true
author = "Marín"
tags = ["JavaScript", "Mermaid", "AI", "Tooling"]
keywords = ["Mermaid", "GIF", "Google Docs", "diagrams", "Claude Code", "agent skill"]
description = "pele-gif turns Mermaid diagrams into animated GIFs that fit a Google Docs page."
showFullContent = false
+++

[pele-gif](https://github.com/marinhero/pele-gif) turns [Mermaid](https://mermaid.js.org) diagrams into animated GIFs that fit a Google Docs page. This is one of them:

![Sequence diagram of a coffee order, drawn one arrow at a time](/images/pele-gif-sequence.gif)

## Why a GIF?

When a sequence diagram has a lot of arrows, it's hard to know where to start reading. If the arrows show up one at a time, you read them in the order things happen. Google Docs already plays GIFs, so the people reading the doc don't need to install anything.

## How it works

You give it a Mermaid file and it gives you back a GIF, plus a PNG of the finished diagram. It also takes Markdown files, and makes a GIF for each Mermaid diagram it finds in them.

The drawing itself is done by [Pele](https://pele.run). My script takes that drawing, works out the steps, moves a dot along each arrow and saves the frames as a GIF. It all runs on your computer, so your diagrams aren't uploaded anywhere.

It works as a skill for Claude Code, Codex and Pi, so you can ask for what you want:

> Make a GIF of our login flow for my Google Doc.

You can also run it yourself. You need Node 20 or newer:

```sh
git clone https://github.com/marinhero/pele-gif.git
cd pele-gif
npm install
node scripts/render.mjs examples/sequence.mmd
```

## Explaining each step

The text under the coffee diagram comes from comments in the Mermaid file. `why` explains a step and `set` changes a value in the table:

```
Pay-->>App: Approved
%% set order = paid
%% why Only a paid order reaches the barista.
```

Other Mermaid tools ignore these comments, so the same file still works everywhere else.

## Small decisions

- The GIF plays once and stops on the finished diagram. A diagram that keeps moving next to the text you're trying to read gets annoying quickly. If you want it to loop, use `--plays 0`.
- The first frame is the finished diagram too. If you export the doc to a format that only keeps one frame, you still see everything.
- It warns you when the text would be too small to read on the page.

## What it can't do

- Emoji come out blank or as a box.
- Mermaid themes don't work.
- Pele has its own way of placing things, so the diagram won't look exactly like it does on GitHub.

The code and more examples are on [GitHub](https://github.com/marinhero/pele-gif).
