<!-- discovery:md -->
---
title: "Building a Phone With AI, Week 3 — What the Pixel Heard"
url: https://amplifylabsai.com/blog/omamobile-third-week
description: "I tapped the microphone and got nowhere. Six hours later our AI engineers played eight words to the Pixel. Here’s what it typed."
---

[← All insights](https://amplifylabsai.com/blog/) Field note / OmaMobile / December 26, 2026

# Building a Phone With AI, Week 3 — What the Pixel Heard

I tapped the microphone and got nowhere. Six hours later our AI engineers played eight words to the Pixel. Here’s what it typed.

By David Silva Smith · December 26, 2026

At 9:57 Tuesday morning I was sitting on the floor with a Pixel 11 Pro XL in one hand, filming it with my other phone. I tapped the microphone button and waited. “Yep, looks like it’s not working at all. Okay, great.”

I missed the most useful part of the video while I was recording it. In pink letters right above the keyboard, the phone was telling me what was wrong. “Voxtype isn’t running.”

December 22, 2026 · 1 min 26 sec · [Watch on YouTube](https://www.youtube.com/watch?v=DQtD-ilAvjE)

Voxtype is the software that turns speech into text. I was trying to test the microphone. I hadn’t even established that the software was listening.

## What the AI engineers tried that afternoon

I’m building OpenThumb, a phone I want to be able to change just by talking to it. The prototype runs Linux using the open-source OmaMobile project. I have AI agents doing the engineering, including running tests on the physical phone.

One of my favorite tests this week involved two computers talking to each other through the air.

The engineers installed the voice software on the Pixel that afternoon. At 4:08 p.m. the test log records a computer playing a sentence through its speaker for the Pixel’s microphone to pick up.

> Pixel audio check. Today is clear and sunny.

At 8% speaker volume, the Pixel came up with this.

> Come here.

At 45%, it came up with this.

> I don't know how many. Pixel audio chat. Today is clear and sadh.

I’d love to know where it got “I don’t know how many.”

Six of the eight words in the sentence matched. If all I saw in a progress report was “six out of eight,” I’d have missed the five words it added at the beginning. And if I’d only watched my own video, I’d still be wondering whether the microphone worked.

I can now say the physical microphone picked up enough speech for the phone to transcribe most of a sentence under those conditions. I still want to tap the same button I tapped that morning and see my own words appear.

## The test I’d add to last week’s report

[Last week](https://amplifylabsai.com/blog/omamobile-second-week) I wrote about connecting a Bluetooth device, listening, using a microphone and reconnecting. This week I grabbed a pair of earbuds my wife had gotten at an event.

They paired. I heard audio on the right. It stopped about the time I started telling you it was working. I didn’t hear anything on the left.

The next morning the engineers ran three 30-second audio tests with different formats. The software recorded zero gaps lasting 50 milliseconds or longer. Those tests measured audio moving through the system. They didn’t tell me what came out of either earbud. I’d like to repeat the test with a known-good pair and a recording that says “left” in one ear and “right” in the other.

There’s a useful distinction here for anyone managing AI engineers. When I ask whether something works, I want the actual input, the actual output and the part of the process the test skipped. I can read those two ridiculous sentences in a few seconds and know exactly what I want tested next.

## One change you can see in the public project

On Christmas Day, the [OmaMobile Linux kernel history](https://github.com/omamobile/linux-omamobile/commit/36d35cac88fdc077080f92a52acd5a275ba5881c) recorded my contribution adding support for the Wi-Fi chip in the Pixel 11 Pro XL. The change also avoids a three-second stall when setting up the wireless interface.

If you watch me announce that Wi-Fi is broken on Tuesday and then successfully load Microsoft’s website, you’ll see why I’m careful about the dates. The phone was already getting online in my development setup. The public change came later. I still don’t know why my own site didn’t load.

[Follow the phone at OpenThumb](https://getopenthumb.com/).

 Prototype status

### Not a finished phone.

The Pixel runs Linux. I’m still testing touch response, audio and dictation.

### Continue reading

- [Week 2 →](https://amplifylabsai.com/blog/omamobile-second-week)

- [Week 1 →](https://amplifylabsai.com/blog/omamobile-first-week)

- [Pixel 11 Pro XL guide →](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl)

- [Giving AI eyes →](https://amplifylabsai.com/blog/giving-ai-eyes)

- [Mobile research →](https://amplifylabsai.com/research/mobile-computing)

[All insights →](https://amplifylabsai.com/blog/)
