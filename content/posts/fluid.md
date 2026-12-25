+++
title = "The Aquatic Music Pipeline"
date = "2026-03-18"
author = "Marín"
tags = ["Go", "TUI", "Toys", "AI", "Deno", "TypeScript"]
keywords = ["Go", "Bubbletea", "Charm", "TUI", "music", "file manager", "Deno", "corriente", "fluid"]
description = "Two toys I use to get music onto my waterproof headphones: Corriente downloads it and Fluid copies it over."
showFullContent = false
+++

I like listening to music while I swim, but streaming doesn't work underwater.

I tried using my headphones via Bluetooth and they obviously didn't work submerged. The lifeguard also reminded me that phones aren't allowed near the pool, because if the screen breaks they have to drain the whole thing.

Luckily my waterproof headphones have built-in storage, but they need actual files. So I built two things: **Corriente** (Spanish for *current*), which downloads the music, and **Fluid**, which copies it to the headphones. Other tools like these exist, but building my own was more fun.

## Corriente

### The Need

When I hear a song I like, I want to have it for my swim workouts. Getting it onto my server as a tagged MP3 takes way too many manual steps.

### The Prompt

> Build a TypeScript HTTP server that accepts music streaming URLs, resolves track metadata via API, finds and downloads matching audio files, and organizes them into Artist/Album/Track structure. Add automatic metadata tagging with ffmpeg (title, artist, album, track number, album art). Include a queue system with auto-sync, concurrency controls, and an API designed for Apple Shortcuts integration.

### What I Got

Corriente is a self-hosted API that turns streaming URLs into organized, tagged audio files. I share a link from an Apple Shortcut and it queues the download, finds the right match (with optional audio fingerprinting to avoid covers and live versions), tags everything with metadata and album art, and puts it in the right folder. It runs in the background on my home server and it's written in TypeScript with Deno.

![Corriente web interface](/images/corriente.png)

## Fluid

### The Need

I have music on my server and waterproof headphones that mount as USB storage. I wanted an easy way to copy music from one to the other. My server doesn't have a monitor, so it had to work over SSH.

### The Prompt

> Build a terminal-based dual-pane file manager in Go using the Charm.sh ecosystem (Bubbletea, Bubbles, Lipgloss). Left pane is source, right pane is destination. Vim-style navigation (hjkl). Space to select files, Tab to switch panes, `c` to copy. Two copy modes: preserve directory structure or flatten to root. Add a USB device manager that auto-mounts devices. Progress bars for copy and delete operations. Skip files that already exist at the destination.

### What I Got

Fluid copies music to a USB device. It has two panes and vim keys, and it detects USB devices and mounts them for you. You can preserve your folder structure or flatten everything to the root.

![Fluid file browser](/images/1.png)
![Fluid selecting files](/images/2.png)
![Fluid copying files](/images/3.png)

## How I use this

My headphones stay plugged into the server, charging. I hear a song on my phone, tap an Apple Shortcut, and Corriente downloads it to the server. Before a swim, I SSH in, open Fluid, and copy whatever's new to the headphones. Then I unplug them and go to the pool.
