<!-- discovery:md -->
---
title: "Can we turn a new Android phone into a native Linux phone? Our first seven days"
url: https://amplifylabsai.com/blog/omamobile-first-week.html
description: "A Google Pixel works normally on stock Android. Here is what it took over seven days to boot experimental native Linux on a new Pixel 11 Pro XL, drive its physical display, and verify real-world outcomes."
---

[← All insights](https://amplifylabsai.com/blog/index.html) Engineering field note / OmaMobile / December 15, 2026

# Can we turn a new Android phone into a native Linux phone? Our first seven days

A Google Pixel works normally on stock Android right out of the box. Here is what happened when we tried to boot a completely different operating system—native Linux—on the same hardware over seven days.

By Amplify Labs AI · December 15, 2026 · First-week window: December 3–9 · Experimental development prototype

A Google Pixel works perfectly well when it runs Android. But what happens when you try to run a completely different operating system on the same hardware?

On December 3, our new Google Pixel 11 Pro XL arrived. We weren't trying to repair it. We wanted to make it run [OmaMobile](https://omamobile.org/), an independent open-source native Linux operating system built for a different vision of what a phone can be: a computer that its owner can customize, including through AI.

Android itself uses a device-specific version of the Linux kernel, so the challenge wasn't simply getting Linux to run on a phone. The factory Android software already knows how to operate the Pixel's specific hardware. A more conventional Linux system, using a newer mainline kernel and a Linux desktop, needs its own support for that hardware. Without it, even basic functions like displaying an image, detecting a touch, connecting to Wi-Fi, charging the battery, and making a call can fail.

Think of this as buying a brand-new laptop, installing an operating system that doesn't yet have the drivers for that particular model, and discovering that the screen, keyboard, wireless connection and power controls no longer work. Now imagine that computer is a tightly integrated smartphone, where all of those parts have to cooperate to make a phone you can actually carry around.

In plain terms, an operating system **kernel** is the core traffic controller between software and silicon, and **drivers** are the model-specific translators that tell each physical chip how to turn on, coordinate timing, and move data. On a phone, every subsystem—power rails, display clocks and high-speed pixel transfer to the screen, touch sensors, audio routing, cellular modems, and flash storage—requires its own verified support. We were not writing all of those drivers from scratch or working in a vacuum: existing community work on Pixel and Tensor hardware gave us an essential foundation, and our job was to bring those pieces up for this specific phone.

## Why getting a picture on the screen was such a big deal

An app developer can ask the operating system to draw a button. We were working several layers below that. The operating system has to initialize the display hardware, manage its power and timing, and send the actual pixels to the panel. A successful kernel registration and even a software-generated screenshot don't prove that any of that is working—Linux can think it has a display and draw into memory while the glass in front of you stays completely blank.

Our first milestone was to boot a mainline Linux development build while preserving a recovery path to the original Android system. We ran our experiments from the phone's spare boot slot while keeping internal data storage read-only—a risk-reduction safeguard so an experiment wouldn't overwrite Android, though no safeguard makes hardware damage impossible. For much of the first week, that experimental Linux build could communicate over a USB cable even when the phone's physical display was blank.

On December 4, we did view a temporary desktop remotely over a cable, but that stepping stone ran inside the phone's stock-kernel rescue environment rather than our experimental mainline Linux build. Neither step erased Android, and neither meant the phone's hardware worked under mainline Linux.

On December 9, we verified an actual Linux desktop on the Pixel's own OLED screen, at 1344 × 2992 and 120 Hz. That's not a finished phone—cellular service, persistent installation, and many peripherals were still open. But now you can appreciate why it mattered.

 Baseline (already works)

### Stock Android on Pixel 11 Pro XL

- **Apps & interface:** Standard Android apps and system UI

- **OS & drivers:** Google's device-specific kernel and factory Pixel drivers

- **Phone hardware:** OLED screen, touch, audio, Wi-Fi, battery, cellular, and storage cooperate out of the box

 Experimental port (spare boot slot)

### Native Linux (OmaMobile / mainline)

- **Desktop & AI layer:** Sway desktop and customizable OmaMobile shell

- **OS & open drivers:** Newer mainline Linux kernel; display power, clocks, pixel link, touch, audio, modem, and storage must be brought up separately

- **Same Pixel hardware:** Internal Android data kept read-only as a safeguard; Android stays intact in the other slot

Conceptual comparison: why a phone whose screen works normally on factory Android still needs model-specific kernel and driver bring-up before an experimental mainline Linux build can light up the same OLED panel.

## Why are we doing this?

Imagine telling your phone how you want it to work, rather than searching for an app that does something close to what you need. Our long-term vision is a phone that can be adapted to the person using it, with AI able to help customize the underlying system—whether for an individual who wants a calmer, custom-built tool or a business exploring voice-first, workflow-specific mobile devices. We are contributing to the independent open-source [OmaMobile](https://omamobile.org/) project maintained by Derek Ross, building on the work of Derek Ross, [Adrien Lacombe's Tensor kernel work](https://github.com/adrienlacombe/linux-omarchy-mobile), and other community developers; we did not create Linux or the project from scratch. Amplify Labs AI is an independent contributor, is not affiliated with Google, and is not the official or exclusive source of OmaMobile.

The first week was an experiment in both mobile operating system engineering and how far an organized team of AI agents can advance a difficult real-world engineering problem. Here's what happened, including the setbacks.

## The first seven days

Every entry below states both the environment it ran in (stock-kernel rescue vs. experimental mainline Linux) and the kind of evidence behind it, because "it worked" means very different things at different stages.

- Remote worked over a cable; the physical screen was not the test

- On hardware observed on the real phone

- Built only compiled or tested offline

- Setback failed or stalled

1.  Dec 3On hardware

### Phone arrives working on Android; first experimental Linux boot

The Pixel 11 Pro XL arrived running factory Android normally. We left that installation intact and booted an experimental pre-release build of mainline Linux 7.3 from the phone's spare boot slot, keeping internal storage read-only as a risk-reduction safeguard. That experimental Linux build stayed up for 1 hour 4 minutes over a USB network link—while the physical screen remained blank because mainline display support wasn't working yet.

1.  Dec 4Remote Built only

### A temporary desktop via stock-kernel rescue, viewed over a cable

As a stepping stone, we booted a temporary Linux desktop inside the phone's *stock-kernel rescue environment*—distinct from our experimental mainline Linux build—and viewed it remotely from another computer over USB. That let us test an on-screen keyboard, clipboard, and notification shade and confirm the touch controller was detected, while staging native hardware descriptions and initial upstream fixes. It was not a working physical screen on mainline Linux.

1.  Dec 5On hardware Built only

### Building the engineering factory

We split the work among separate AI engineering lanes: shell and desktop, boot packaging, drivers, and independent verification. A memory-only test of the shell and boot package passed on the phone with internal storage verified read-only before and after. Plans for connectivity, touch and haptics, and Android app compatibility went to the upstream project as [pull request #1283](https://github.com/derekross/omamobile/pull/1283), which was merged the next day. Most new mainline drivers were still only compiled offline, not working on the phone or released.

1.  Dec 6On hardware Setback

### Mainline Linux sees a display, but the glass stays blank

Under the experimental mainline build, our display driver powered the panel, Linux registered a 1344 × 2992, 120 Hz screen, and timing signals were present. Software could even capture an internal framebuffer image. Yet the high-speed pixel-transfer stage to the OLED glass stayed idle. Linux reported a working display; anyone looking at the physical phone still saw a dark screen.

1.  Dec 7Setback

### Another run at the same wall

We reworked the display controller's clocks and test-pattern settings and tested again on the device. The attempt is recorded as failed. We list it here because a week of real hardware bring-up is mostly days like this one.

1.  Dec 8Setback Built only

### Locked in the bootloader

New experimental boot images stopped in the phone's bootloader with a boot-failure reason, and recovering the device required a physical unplug and manual recovery. Our safety rules stopped us from blindly flashing images. Meanwhile, power-management hardening fixes were compiled offline, and several focused driver changes were split into smaller proposals for upstream review. Compiled code does not count as working hardware.

1.  Dec 9On hardware

### The physical OLED screen comes alive on experimental mainline Linux

Two display-link fixes did it: correcting a swapped clock-lane mapping on the display interface and fixing the high-speed pixel-transfer settings. Eight-color test bars appeared on the real OLED panel, followed by a solid blue framebuffer and then a live Sway 1.12 desktop at 1344 × 2992 and 120 Hz. The day-seven checkpoint also recorded 905 of 905 internal automated tests passing across 92 modules, with none skipped. Those are regression checks for our tooling, not 905 working phone features. The system remained a temporary memory-backed build in the spare slot—stock Android was not erased, and daily-driver hardware like cellular service and persistent installation were still unfinished.

## Why the camera mattered

When the screen is the thing being debugged, a software screenshot of what the computer thinks it is drawing is not proof. The compositor can happily "render" into memory for a display nobody can see. So we pointed a webcam at the real phone and treated the camera as an independent observation channel. If the camera could not see pixels on the glass, we did not call it a success.

 ![The actual Pixel 11 Pro XL on a tripod facing a laptop webcam, connected by a blue cable for display testing.](https://amplifylabsai.com/assets/giving-ai-eyes-original.jpg)
Our real test setup (original photograph by David Silva Smith): the phone faces a laptop webcam so the AI can observe the physical display. This photo shows the setup, not the December 9 moment itself. The full story is in [Giving AI eyes](https://amplifylabsai.com/blog/giving-ai-eyes.html).

## What we learned about AI engineering

The speed did not come from asking a chatbot to write an operating system from scratch. It came from a clear objective, reused open-source code, focused lanes of work, repeatable tests, and a strict separation between "compiled," "simulated," "verified on the real device," "merged upstream," and "released." Agents could work on independent problems in parallel while one owner controlled every potentially destructive step on the device. Failed experiments were not wasted; each one handed the next iteration concrete evidence.

The lesson applies directly to businesses adopting AI. Whether you are automating invoicing, support, scheduling, reporting, or building custom tools for your team, internal logs that say "task completed" are not enough. The practical question is always: what independent proof would a skeptical person accept that the real-world outcome actually happened?

### A checklist you can copy

1. Define the real-world success criterion in plain words before you start.

1. Give independent tasks to separate agents, and keep one owner for risky actions.

1. Make every result reproducible by someone else.

1. Test the physical or real system when the claim is about the physical or real world.

1. Keep a safe recovery path before each risky step, without assuming risk is zero.

1. Label every status honestly: proposed, compiled, verified on the real thing, merged, released.

1. Feed real failures into the next experiment instead of hiding them.

1. Never stretch one passing test into "ready for production."

## What happened next (a separate update, December 15)

Everything above covers the December 3–9 first-week window. These later results come from subsequent dates and are kept separate on purpose.

- **Idle processor load dropped sharply (merged December 14).** Our merged contribution [#1377](https://github.com/derekross/omamobile/pull/1377) stopped the interface from redrawing itself when nothing was happening. In two 60-second tests with the experimental Linux screen on, using software rendering on the same phone, average processor use across all cores fell from 92.48% to 1.01%, about a 98.9% reduction. A packaged image built from the same changes measured 2.9%. This is processor load, not a battery-life result.

- **A temporary Android compatibility test (December 14).** Inside the experimental Linux build, a temporary Android compatibility layer booted in 27 seconds, reached the internet and displayed Android Settings. That is one app in a test, not general app compatibility.

- **Storage and modem sleep checks (December 15, morning).** Two consecutive cold boots passed our read-only storage probes, with a short suspend test. Cellular work achieved five consecutive controlled modem sleep-and-wake cycles after a fix to previously failing transitions. During that test, the cleanup step crashed the kernel, and the phone's automatic recovery brought it back. We are reporting that because the run was not perfectly clean. Our internal fast test suite stood at 1,964 of 1,964 passing across 291 modules, which again measures our tooling rather than completed phone features.

-
Before the fix (unmodified experimental Linux shell)**92.48%**
