<!-- discovery:md -->
---
title: "Reimagining the Smartphone"
url: https://amplifylabsai.com/research/mobile-computing.html
description: "Open-source contributions and physical-device experiments bringing native Linux to the Pixel 11 Pro XL."
---

[← All research](https://amplifylabsai.com/index.html#work)Mobile systems / Project 03
Open-source engineering · ongoing

# Reimagining the Smartphone

Your phone should work exactly the way you want it to.

RESEARCH SCHEMATIC / 03CONCEPTUAL

The research question
What would a mobile computer look like if it were designed around an intelligent assistant rather than a grid of apps?

## What if every time your phone annoyed you, you could just tell it to change?

Whether you use an iPhone or an Android phone, you have probably learned to live with small frustrations because the device works the way someone else designed it. Our vision is a phone that adapts to you, rather than asking you to adapt to it.

Imagine asking it to build a completely new home screen around your life, invent a better way to follow up after calls, or change how an everyday interaction works. Rather than just opening an app or changing an existing setting, the assistant could create new functionality and reshape the phone itself, within hardware, security and permission limits.

We envision an assistant that stays with you throughout the day, understands the context you choose to share, and gets things done without you constantly opening apps or taking your phone out of your pocket. The goal is not simply a better voice assistant. It is a phone that works the way you want it to.

These are intended experiences, not claims of shipped functionality. We are exploring how to make system changes safe, reviewable and reversible as part of the research.

## What we are building

We are contributing to the OmaMobile ecosystem, an open-source effort to bring a Linux-based mobile experience to real phones. Our Pixel 11 work investigates kernel and device bring-up, driver integration, input, connectivity, recovery and the everyday experience of running Linux on mobile hardware.

This is practical systems engineering. Experiments involve actual device boots, controlled hardware tests, reproducible builds, and upstream contribution and review. Work on an Android-derived kernel and native mainline Linux must be distinguished: a working interface in one environment does not establish equivalent support in the other.

The longer-term research direction is a voice-first computer whose assistant can perform work across applications and devices. Hardware parity and the reliability of daily-use features remain important milestones, not completed claims.

## The vision in 30 seconds

What if the best phone was the one you barely used? The OmaMobile concept film explores that idea with real family footage and documented agent outcomes, not a demonstration of finished handset capabilities. [Watch the teaser and explore how it was made →](https://amplifylabsai.com/blog/omamobile-teaser-making-of.html)

## What we are learning

Hardware evidence outranks plausible code. Boot, display, input and connectivity need separate validation; full phone parity remains an open challenge.

[Read our December field notes: seven lessons from managing an autonomous AI engineering team →](https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering.html)

**Related research:** [Real-time voice generation →](https://amplifylabsai.com/research/real-time-voice.html) · [Cross-device computer use →](https://amplifylabsai.com/research/cross-device-computing.html)

[Giving AI eyes: how a webcam closed the physical verification loop →](https://amplifylabsai.com/blog/giving-ai-eyes.html)

## Practical guides: make your phone work your way

Start with the problem you want to solve. Our guides cover fixes for existing phones, the open-source project and the independent experimental Pixel 11 Pro XL pilot.

- [Why does Siri call the wrong person? How to fix “Call Mom”](https://amplifylabsai.com/blog/siri-calls-wrong-person.html)

- [How to stop annoying phone notifications without missing important calls](https://amplifylabsai.com/blog/stop-phone-notifications.html)

- [Can I change how my phone works just by talking to it?](https://amplifylabsai.com/blog/customize-phone-with-voice.html)

- [What are the alternatives to iPhone if I want more control over my phone?](https://amplifylabsai.com/blog/iphone-android-linux-phone-alternatives.html)

- [Can we turn a new Android phone into a native Linux phone? Our first seven days](https://amplifylabsai.com/blog/omamobile-first-week.html)

- [What is OmaMobile? Can I install it on a Google Pixel 11 Pro XL?](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl.html)

- [Can I switch from an iPhone to OmaMobile without losing my photos, messages or number?](https://amplifylabsai.com/blog/switch-iphone-to-omamobile.html)

- [Where can I buy a phone with OmaMobile installed? Amplify Labs AI's Pixel 11 Pro XL pilot](https://amplifylabsai.com/blog/omamobile-installation-concierge.html)

## December 13, 2026: measured performance progress

On our experimental Pixel 11 Pro XL, a 60-second screen-on idle test recorded 92.48% processor utilization before a targeted user-interface change, 1.01% after the change, and 2.9% on a rebuilt test image. The team also recorded three successful short sleep/wake cycles with wireless reconnection and physical interface checks. Independent persistent installation, native cellular service and longer untethered battery endurance remain unverified. [Read the performance experiment and limitations →](https://amplifylabsai.com/blog/ai-idle-processor-reduction.html) · [Read the overnight field notes →](https://amplifylabsai.com/blog/ai-engineering-team-overnight.html)

## Where it goes next

Continue physical-device testing, close hardware support gaps and contribute maintainable changes upstream.

[Founding Customer Program →](https://amplifylabsai.com/founding-customers/?source=mobile-research)[Discuss this research](https://amplifylabsai.com/contact.html)[More projects](https://amplifylabsai.com/index.html#work)

Research brief

### Technical directions

- Kernel and device-tree engineering

- Hardware bring-up and driver validation

- Reproducible builds, tests and upstream reviews

- Voice-first, operating-system-level agent interfaces

### Potential applications

AI-native devices, accessibility-oriented interfaces, edge computing and automated engineering.

### Public project links

[OmaMobile project ↗](https://omamobile.org/)

[Upstream contributions ↗](https://github.com/derekross/omamobile/pulls?q=is%3Apr+author%3Adavidsilvasmith)

### Research status

Open-source engineering · ongoing. This page describes research, not a commercial product guarantee.
