<!-- discovery:md -->
---
title: "How AI Engineers Fixed a Linux Sleep Bug in 40 Minutes"
url: https://amplifylabsai.com/blog/ai-engineers-linux-sleep-bug
description: "Five observations showed register corruption after deep sleep; five targeted probes passed after an upstream Linux fix on the Pixel 11 Pro XL. Here is how the team got there."
---

[← All insights](https://amplifylabsai.com/blog/) Engineering case study / OmaMobile / December 26, 2026

# How AI Engineers Fixed a Linux Sleep Bug in 40 Minutes

Five observations showed register corruption after deep sleep; five targeted probes passed after an upstream Linux fix on the Pixel 11 Pro XL. Here is how the team got there.

By David Silva Smith · December 26, 2026

At 10:28 on Tuesday night, December 22, my AI engineers recorded a reproducible problem on my Pixel 11 Pro XL running Linux. By 11:08, they had built and installed a corrected kernel and passed five deep-sleep checks on the actual phone. The 40 minutes is the interval between the documented root-cause test result and the verified fix, not the entire investigation from the first application crash.

It is part of a much larger effort to build [OpenThumb](https://getopenthumb.com/), a phone I can change by talking to it. But the useful story here has very little to do with phones. It is about giving AI engineers the ability to test a hypothesis against a real system.

### Deep-sleep register preservation on the Pixel 11 Pro XL

**Before · 10:28 p.m.**

5 of 5 observations showed corruption

**After · 11:08 p.m.**

5 of 5 targeted probes passed

Measured developer-device test results, Dec. 22, 2026. Five observations of the failing register state before and five passing probes after the fix. Not an overall phone reliability benchmark.

## First, turn the intermittent crash into something repeatable

The phone had three application crash reports after waking from deep sleep. In each report, the engineers found the same unusual clue: the address the program was trying to use corresponded to the value of a particular processor register. On this ARM64 processor it is called `TPIDR2_EL0`. An application can depend on that register retaining its value across sleep.

Rather than make changes and hope an application stopped crashing, the engineers created a tiny test program. It placed a known value in the register, put the phone into deep sleep, then checked the value again after waking. The three crash reports and two live deep-sleep probes all showed corruption. The shallow-sleep and idle controls they ran did not show the same problem.

That experiment narrowed the problem to deep CPU suspend and gave us a very specific thing to verify. We no longer had to wait for another unpredictable application crash.

## Then use the fix that already exists

The engineers discovered that the development kernel was not preserving `TPIDR2_EL0` across deep CPU suspend. They found [Wei Wang's existing upstream Linux fix](https://github.com/torvalds/linux/commit/beeec04046227eba42b7cc5ab32498aa43da9632), which saves this register before suspend and restores it on resume.

The original fix is Wei Wang's work, not something our AI team invented. The AI engineers' contribution was identifying that it addressed our failure, applying it to the Pixel's development kernel, building the corrected software and proving that it worked on our device.

## Finally, test the physical phone

At 11:08 p.m. the corrected build had booted cleanly and all five deep-sleep probes retained their original register values. The team also checked the real display through the camera on the test bench and observed no new crash reports during the bounded test. Later we ran a separate 30-minute plugged-in deep-sleep test and confirmed the phone could wake and get back on Wi-Fi.

It would be easy to say sleep is fixed and move on. That is not what those results prove. They establish that this particular register-preservation failure was corrected on the tested development build. They do not prove that every application will survive sleep, that all phones benefit, or that standby battery life is good. Those are separate tests.

## The part I want to repeat on other engineering projects

The same workflow is useful whether the bug is in a kernel or in a business application. Before asking an AI engineer to fix a difficult defect, give it a way to determine whether it actually fixed anything.

1. Capture the actual failure and compare multiple examples to find a common signal.

1. Create the smallest test that reliably reproduces it, and run a control if possible.

1. Look for a known solution before writing a new one; preserve attribution.

1. Change one thing at a time and rerun the same test on the target system. Keep a way back to a known-good version.

1. Record before-and-after counts, remaining failure modes and what the evidence does not establish.

For me, the compelling part is that this happened on a real piece of hardware while the team was working through the larger phone project. If you can build this kind of feedback loop around a hard engineering problem, you don't have to rely on a model saying it is done.

For the rest of the week's progress, read [Building a Phone With AI, Week 3 — Getting Closer to Everyday Use](https://amplifylabsai.com/blog/omamobile-third-week). If you're trying to apply AI-driven engineering to a real operational or technical challenge, [talk to us at Amplify Labs AI](https://amplifylabsai.com/services).

AI-assisted field note using recorded Dec. 22 hardware tests and the publicly linked upstream patch. Results are scoped to the tested development build; the camera images and raw logs remain private.

 Test result

### Five failures to five passes.

Physical Pixel 11 Pro XL, one deep-sleep register failure, one verified development-build fix. Not a release qualification.

### Continue reading

- [Week 3 progress update →](https://amplifylabsai.com/blog/omamobile-third-week)

- [Week 2 →](https://amplifylabsai.com/blog/omamobile-second-week)

- [Week 1 →](https://amplifylabsai.com/blog/omamobile-first-week)

- [Pixel 11 Pro XL guide →](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl)

- [Giving AI eyes →](https://amplifylabsai.com/blog/giving-ai-eyes)

- [Mobile research →](https://amplifylabsai.com/research/mobile-computing)

[All insights →](https://amplifylabsai.com/blog/)
