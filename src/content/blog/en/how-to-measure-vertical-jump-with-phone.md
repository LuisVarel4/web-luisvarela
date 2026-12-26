---
title: How to measure your vertical jump with a phone
metaTitle: How to Measure Your Vertical Jump with a Phone · Luis Varela
description: Film a jump in slow motion, count the frames you spend in the air, and turn that time into a height. The steps, the formula and the errors to avoid.
date: 2026-12-26
tags: [vertical jump, flight time, slow motion, Pounce]
topics: [guides]
cover: The Pounce logo, a puma on a spring, at the top of a dotted jump over the edge of a planet
project: pounce
diagram: jump
---

You don't need a jump mat or a wall to know how high you jump. A phone that records slow motion is enough, because your height depends on one thing you can see in a video: **how long both feet are off the ground**.

This is called the flight-time method. Here is how to do it by hand, how much to trust the result, and what usually goes wrong.

## The formula

Once you leave the ground, gravity is the only thing slowing you down. You spend half of the air time going up and half coming down, so the total time gives the height:

```text
height (m) = 9.81 × t² ÷ 8
```

Here, `t` is the air time in seconds. Your weight and your height don't matter.

If you'd rather skip the math, find your air time here:

| Air time | Height (cm) | Height (in) |
| --- | --- | --- |
| 0.30 s | 11.0 | 4.3 |
| 0.40 s | 19.6 | 7.7 |
| 0.50 s | 30.7 | 12.1 |
| 0.60 s | 44.1 | 17.4 |
| 0.70 s | 60.1 | 23.7 |
| 0.80 s | 78.5 | 30.9 |

## How to film the jump

1. **Use slow motion.** Pick the highest frame rate your phone offers, usually 120 or 240 frames per second (fps).
2. **Put the phone on the floor**, leaning on something stable, about 2 m away. Don't hold it.
3. **Frame your whole body and the floor.** Your feet matter most, so they have to stay in the shot.
4. **Use good light.** In a dim room your feet blur, and the exact frame gets hard to pick.
5. **Jump and land on the same spot**, with your legs straight when you leave the ground and when you touch it again.

## How to count the frames

Open the clip in a player that moves one frame at a time. On a computer, VLC does it with the <kbd>E</kbd> key. Then find two frames:

- **Takeoff:** the first frame with both feet off the ground.
- **Landing:** the first frame where a foot touches the ground again.

Subtract one from the other and divide by the frame rate. Say you filmed at 240 fps, took off at frame 412 and landed at frame 532:

```text
532 − 412 = 120 frames
120 ÷ 240 = 0.5 s in the air
9.81 × 0.5² ÷ 8 = 0.307 m, or 30.7 cm
```

> **Divide by the rate you filmed at, not the playback rate.** A 240 fps clip often plays at 30 fps, which is why it looks slow. Dividing those 120 frames by 30 would give 4 seconds in the air.

## Why the frame rate matters

It's easy to be one frame off, and the cost depends on the frame rate. For a jump of half a second, one frame is worth about 4 cm at 30 fps, 2 cm at 60 fps, 1 cm at 120 fps and 0.5 cm at 240 fps.

So a normal 30 fps video tells you roughly how high you jump, but it can't show that you improved by 2 cm. Slow motion can.

## What makes the result wrong

**Bending your legs before landing.** This is the big one. If you tuck your knees or land with flexed ankles, your feet touch the ground later, and the formula reads that extra time as height. In a [2024 simulation study](https://pmc.ncbi.nlm.nih.gov/articles/PMC11368081/), ankle position at landing alone could overestimate a 30 cm jump by 18%. That's more than 5 cm you didn't jump.

**Comparing it with a wall test.** In a jump-and-reach test you measure your standing reach with flat feet, so rising onto your toes counts as part of the jump. Flight time starts counting after that, when your feet have already left the ground. Expect a lower number, and compare only jumps measured the same way.

**Trusting a single jump.** Do three, with rest in between, and film them all from the same place. Your best is your record, and how far apart they are shows how consistent you are.

## Is it accurate enough?

For tracking your own progress, yes, if you film in slow motion and always land the same way. My Jump, a well-known app based on this method, has been compared with lab equipment many times. A [2023 review of 21 studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC10656545/) found it valid and reliable, while noting that this applies to flight-time measurements specifically.

That review is about My Jump, not about every app or a count done by hand. The method is sound, and your filming decides the rest.

## Doing it without the math

I built [Pounce](https://pounce.luisvarela.dev/) because I wanted this to take seconds. It's free, it runs in the phone's browser, and the video never leaves your device. You record a jump or import a slow-motion clip, mark the two frames, and it gives you the height along with the margin of error for your frame rate.

<figure>
  <div class="shots">
    <img src="/projects/pounce/pounce6.webp" alt="Pounce camera screen with a dashed box on the floor line that marks where the feet go" width="580" height="1204" loading="lazy" decoding="async" />
    <img src="/projects/pounce/pounce7.webp" alt="Pounce marking screen: takeoff at frame 61, landing at frame 87, and 0.867 seconds of air time" width="580" height="1204" loading="lazy" decoding="async" />
  </div>
  <figcaption>Framing the jump, and marking takeoff and landing. This clip was filmed at 30 fps, so the app warns that each frame is worth 7.1 cm.</figcaption>
</figure>

It can also look for both frames by itself, and you can always correct them. I haven't compared it with a force plate yet, so treat the automatic marks as a suggestion and check them before you save the jump.

To see how the detection works, read [the Pounce project page](/projects/pounce/).
