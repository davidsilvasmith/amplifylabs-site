<!-- discovery:md -->
---
title: "Seven days from a new Pixel to native Linux: our first week with OmaMobile"
url: https://amplifylabsai.com/blog/omamobile-first-week.html
description: "A dated engineering field note on the first week of a Pixel 11 Pro XL port: a screen that stayed dark, the setbacks, how an AI team checked its own work, and what it means for your business."
---

[← All insights](https://amplifylabsai.com/blog/index.html) Engineering field note / OmaMobile / December 15, 2026

# Seven days from a new Pixel to native Linux: our first week with OmaMobile

A brand-new phone arrived on December 3. By day seven its own screen was showing a Linux desktop. It was not a finished phone, and the road was not a straight line.

By Amplify Labs AI · December 15, 2026 · First-week window: December 3–9 · Development prototype

For most of the first week, the phone's screen was black. Not broken, just silent: the operating system could run, we could talk to it over a cable, and the glass still showed nothing.

On December 3, a new Google Pixel 11 Pro XL arrived. By December 9, a native Linux desktop was showing on its own physical display at 1344 × 2992 and 120 Hz. That is a remarkable distance to travel in seven days. It is also a long way from a phone you can use. This is the honest version of how we got there, including the days that went wrong.

We wanted to explore a different kind of mobile computer, one where you can describe what you want and an AI agent can work with the operating system instead of being confined to a pile of separate apps. [OmaMobile](https://omamobile.org/) is an independent open-source mobile Linux project maintained by Derek Ross. We are independent contributors working on the Pixel 11 Pro XL port. We are not affiliated with Google, and we are not the official or exclusive source of OmaMobile. Existing community work, including the Pixel 7 Pro and the wider Tensor-phone effort, such as [Adrien Lacombe's kernel work](https://github.com/adrienlacombe/linux-omarchy-mobile), was an essential starting point. We did not write Linux or OmaMobile from scratch.

## The first seven days

Every entry below is labeled by the kind of evidence behind it, because "it worked" means very different things at different stages.

- Remote worked over a cable; the screen was not the test

- On hardware observed on the real phone

- Built only compiled or tested offline

- Setback failed or stalled

1.  Dec 3On hardware

### First boot, stored data protected

A pre-release build of Linux 7.3 ran from the phone's spare boot slot and stayed up for 1 hour 4 minutes over a USB network link. The phone's storage was set to read-only, so a mistake could not damage the existing system. That recovery-first rule shaped every day that followed.

1.  Dec 4Remote Built only

### A temporary desktop, seen from another computer

Using the phone's stock-kernel rescue environment, we ran a temporary Linux desktop with an on-screen keyboard, clipboard and notification shade, and we confirmed the touch controller was detected. We also prepared native hardware descriptions and the first fixes for upstream. This was a remote view of a temporary setup, not a working screen on a native Linux kernel.

1.  Dec 5On hardware Built only

### Building the engineering factory

We split the work among separate agents: shell and desktop, boot packaging, drivers, and independent verification. A memory-only test of the shell and boot package passed on the phone with storage verified read-only before and after. Plans for connectivity, touch and haptics, and Android app compatibility went to the upstream project as [pull request #1283](https://github.com/derekross/omamobile/pull/1283), which was merged the next day. Most new drivers were still only compiled, not released.

1.  Dec 6On hardware Setback

### The display wakes up, but shows nothing

The native display driver powered the panel and Linux registered a 1344 × 2992, 120 Hz screen, and the panel's timing signals were visible. But the stage that actually sends pixels to the glass stayed idle. Linux believed it had a display. A person looking at the phone saw none.

1.  Dec 7Setback

### Another run at the same wall

We reworked the display controller's clocks and test-pattern settings and tried again on the phone. The attempt is recorded as failed. We list it here because a week of progress is mostly days like this one.

1.  Dec 8Setback Built only

### Locked in the bootloader

The new test images made the phone stop in its bootloader with a boot-failure reason, and getting it back needed a physical unplug and manual recovery. Our safety rules meant we could not simply keep flashing until something worked. Meanwhile, power-management hardening fixes were compiled, and several focused driver changes were split into smaller proposals for upstream review. None of that counts as working hardware yet.

1.  Dec 9On hardware

### The physical screen comes alive

Two display-link fixes did it: a swapped clock-lane connection on the display interface and the high-speed transfer settings. Eight-color test bars appeared on the real panel, followed by a solid blue framebuffer and then a live Sway 1.12 desktop at 1344 × 2992 and 120 Hz. The day-seven checkpoint also recorded 905 of 905 internal automated tests passing across 92 modules, with none skipped. Those are regression tests for our tooling, not 905 phone features. The system was still a temporary development setup that runs from memory, not an installed phone.

## Why the camera mattered

When the screen is the thing being debugged, a screenshot of what the computer thinks it is drawing is not proof. The compositor can happily "render" to a display nobody can see. So we pointed a webcam at the real phone and treated the camera as an independent observer. If the camera could not see it, we did not call it a success.

 ![The actual Pixel 11 Pro XL on a tripod facing a laptop webcam, connected by a blue cable for display testing.](https://amplifylabsai.com/assets/giving-ai-eyes-original.jpg)
Our real test setup (original photograph by David Silva Smith): the phone faces a laptop webcam so the AI can observe the physical display. This photo shows the setup, not the December 9 moment itself. The full story is in [Giving AI eyes](https://amplifylabsai.com/blog/giving-ai-eyes.html).

## What we learned about AI engineering

The speed did not come from asking a chatbot to write an operating system. It came from a clear objective, reused open-source code, focused lanes of work, repeatable tests, and a strict separation between "compiled," "simulated," "verified on the real device," "merged upstream," and "released." Agents could work on independent problems in parallel while one owner controlled every potentially destructive step on the device. Failed experiments were not wasted; each one handed the next iteration evidence.

The lesson applies well beyond phones. If your business is automating something with AI, such as invoicing, support, scheduling or reporting, the same question matters: what proof would a skeptical person accept that it really works?

### A checklist you can copy

1. Define the real-world success criterion in plain words before you start.

1. Give independent tasks to separate agents, and keep one owner for risky actions.

1. Make every result reproducible by someone else.

1. Test the physical or real system when the claim is about the physical or real world.

1. Keep a safe recovery path before each risky step.

1. Label every status honestly: proposed, compiled, verified on the real thing, merged, released.

1. Feed real failures into the next experiment instead of hiding them.

1. Never stretch one passing test into "ready for production."

## What happened next (a separate update, December 15)

Everything above covers December 3–9. These later results come from different dates and are kept apart on purpose.

- **Idle load dropped sharply (merged December 14).** Our merged contribution [#1377](https://github.com/derekross/omamobile/pull/1377) stopped the interface from redrawing itself when nothing was happening. In two 60-second tests with the screen on, using software rendering on the same phone, average processor use across all cores fell from 92.48% to 1.01%, about a 98.9% reduction. A packaged image built from the same changes measured 2.9%. This is processor load, not a battery-life result.

- **A temporary Android environment (December 14).** An Android compatibility layer booted in 27 seconds, reached the internet and displayed Android Settings. That is one app in a test, not general app compatibility.

- **Storage and sleep (December 15, morning).** Two consecutive cold boots passed our read-only storage probes, with a short suspend test. Cellular work achieved five consecutive controlled modem sleep-and-wake cycles after a fix to previously failing transitions. During that test, the cleanup step crashed the kernel, and the phone's automatic recovery brought it back. We are reporting that because the run was not perfectly clean. Our internal fast test suite stood at 1,964 of 1,964 passing across 291 modules, which again describes our tooling.

-
Before the fix (unmodified shell)**92.48%**
