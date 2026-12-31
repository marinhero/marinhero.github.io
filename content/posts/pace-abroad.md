+++
title = "Pace in Kilometers and Miles on My Garmin"
date = "2026-12-30"
draft = false
author = "Marín"
tags = ["Garmin", "Monkey C", "Running", "AI"]
keywords = ["Garmin", "Connect IQ", "Monkey C", "data field", "running pace", "fenix 8", "Claude Code"]
description = "Pace Abroad is a Garmin data field that shows your pace in kilometers and miles together."
showFullContent = false
+++

I think about running pace in minutes per kilometer. My American running friends think in minutes per mile, so telling them how fast I'm going means converting in my head mid-run. At this point I should be used to it, but I simply cannot forgo 15+ years of training in kilometers.

It goes the other way too. Americans who run abroad think in miles, and everyone around them is talking in kilometers.

My watch can show one or the other, so I made [**Pace Abroad**](https://apps.garmin.com/apps/a187ed2a-66ac-4a4d-a7c9-cfce17d21502), which shows both:

![My watch on a rainy run, with the field circled in red: 5:29 per km and 8:50 per mile](/images/pace-abroad-run.jpg)

## What it does

You install it on the watch, and then you can add a data field with both units to any of Garmin's data screens. You pick what it shows:

- **Pace:** current, average, lap or last lap
- **Distance:** how far you've run

![Two watch screens: pace, with 5:00 per km and 8:03 per mile, and distance, with 21.10 km and 13.11 miles](/images/pace-abroad.png)

## How I built it

I used Claude Code, in this order:

1. **Spec.** I wrote down what the field should do and turned it into a prompt.
2. **Plan.** One Claude split the work between other agents.
3. **Build and test.** Each agent wrote its part and tested it in Garmin's simulator.
4. **Review.** The first Claude broke the code on purpose to check the tests. It swapped kilometers and miles, and every test still passed.
5. **Repeat.** Whatever the review found went back to step 3, in a loop, until nothing was left to fix.
6. **Run.** I put it on my watch and went out.

On the left it's in the simulator during a made-up run. On the right it's on my watch during a real one:

![The simulator showing 4:16 per km and 6:53 per mile, next to a photo of my wet watch showing 10:13 per km and 16:27 per mile](/images/pace-abroad-watch.jpg)

## Different watches, different screens

The math is the easy part. The watch gives you the speed in meters per second, so in Monkey C, Garmin's own language, it comes down to this:

```
pace per km   = 1000 / speed
pace per mile = 1609.344 / speed
```

The hard part is the screen. Mine is round, so the slots near the edge lose a corner. Other watches have smaller screens, or a round window cut into the screen that the numbers have to stay clear of.

You can also split the screen into several slots, up to eight on my watch. Garmin tells the field how big its slot is and which sides are cut off, but not where it is on the screen. The field has to work out how much room is left and make the numbers as big as it can.

These are the 12 layouts on my watch, a fēnix 8. I added the red lines to show the slots:

![The field drawn in every slot of the 12 screen layouts of a fēnix 8](/images/double-field-layouts.png)

It shows one metric at a time, so if you put it in two slots, both show the same thing.

Pace Abroad is free on the [Connect IQ store](https://apps.garmin.com/apps/a187ed2a-66ac-4a4d-a7c9-cfce17d21502).
