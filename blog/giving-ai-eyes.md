<!-- discovery:md -->
---
title: "Giving AI eyes: when the screen is still black."
url: https://amplifylabsai.com/blog/giving-ai-eyes.html
description: "A real Linux phone experiment shows why autonomous AI needs independent evidence of physical outcomes, not just successful tests and logs."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Field notes / Autonomous engineering / December 9, 2026

# Giving AI eyes: when the screen is still black.

Sometimes the most useful upgrade to an AI engineering team is a webcam.

By David Silva Smith · Amplify Labs AI

![The actual Pixel 11 Pro XL mounted on a tripod in front of a laptop webcam, connected by a blue cable, during the Linux display experiment.](https://amplifylabsai.com/assets/giving-ai-eyes-original.jpg)
The actual experimental setup, photographed by David Silva Smith. The phone faces the laptop's built-in webcam so the AI can observe the physical display.

My AI agents kept telling me they were making progress getting Linux running on my Pixel 11 Pro XL.

The screen was still black.

As part of our [OmaMobile research](https://amplifylabsai.com/research/mobile-computing.html), we have been working toward a phone designed around an intelligent assistant. Autonomous engineering agents investigate drivers, build kernels, run tests, reboot the experimental device and examine the results. The goal is a phone that works the way its owner wants, not just another interface for a chatbot.

## Good diagnostics. Wrong finish line.

On December 9, a display test finally made the physical screen turn completely white. I saw it myself. It was a real milestone: the panel could emit light under the experimental mainline Linux kernel. But that diagnostic was not the same as successfully displaying ordinary graphics.

Subsequent engineering cycles reported promising display telemetry and a running desktop environment. When I checked the actual phone, it was black. The agents had useful evidence about individual parts of the system, but not independent evidence of the outcome I cared about.

## I gave the AI a way to look.

The solution was decidedly low-tech: I put the phone on a tripod facing a laptop's built-in webcam, with the blue cable still connecting the devices. The agent captured a frame from the camera and identified the phone in it. Its first observation confirmed the problem: the physical screen was still black.

I no longer needed to be the only person checking what was visible. The agent was instructed to capture images during its experiments and keep working on the display until a camera image showed real color bars or a visible desktop in normal display mode.

Conceptual diagram of the experimental verification loop, not a photograph or a live status indicator.

**Close the feedback loop.** A successful command proves that a command ran. It does not necessarily prove that the world changed in the way you intended.

## What this means beyond phone engineering

The same principle applies when AI sends a customer message, publishes a website, creates a report or controls a machine. Verify delivery, inspect the published page, reconcile the report against its source, or observe the physical output. Give the AI access to an independent source of evidence rather than relying exclusively on its own success report.

## One Minute AI: a prompt to try today

Before you call this task complete, define what success looks like in the real world. Identify an independent way to observe the result. Compare the actual outcome with the expected outcome. If you cannot verify it, report exactly what is known, what is still unverified and what evidence would close the gap.

For autonomous workflows, separate simulated, offline-tested, compiled, physically verified and upstream-accepted work where those stages apply. Use the stage that actually matters to the objective. Don't confuse a clean test suite with a finished product.

**Research status:** The engineering log records successful camera capture and a direct observation of the black display. The camera-assisted verification loop was assigned to the active engineering worker. A fully functioning normal-mode display, reliable unattended recovery and complete phone parity were not established by this experiment. Webcam captures were restricted to local scratch storage; no private capture frames are published here.

Try the real-world finish-line test
For one task, write down the difference between a signal of activity and the outcome you actually want.

- **Software:** passing tests versus the intended feature working on the actual target device.

- **Business:** a report generated versus the right report reaching the person who needs it.

- **Creative work:** a video rendered versus a video that plays and communicates its intended message.

These are examples, not additional experimental results. Pick the simplest independent check at the relevant finish line. For the broader management lesson, read [what happened when our AI workforce made us wait](https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering.html).

[Get practical AI tips →](https://amplifylabsai.com/newsletter.html)[Discuss your business workflow →](https://amplifylabsai.com/services.html#inquiry)

The engineering lesson

### Measure the outcome, not the activity.

1. Define observable success.

1. Run the experiment.

1. Collect independent evidence.

1. Compare and correct.

1. Repeat until verified.

### Related research

[Reimagining the Smartphone →](https://amplifylabsai.com/research/mobile-computing.html)

[Autonomous Engineering & Orchestration →](https://amplifylabsai.com/research/orchestration.html)

[Seven lessons from managing an AI engineering team →](https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering.html)
