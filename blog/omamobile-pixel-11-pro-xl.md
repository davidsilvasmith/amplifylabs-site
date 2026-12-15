<!-- discovery:md -->
---
title: "What is OmaMobile? Can I install it on a Google Pixel 11 Pro XL?"
url: https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl.html
description: "Learn what OmaMobile is, which phones are supported, the Pixel 11 Pro XL development status, the upstream download route and Amplify Labs AI's experimental pilot."
---

[← All insights](https://amplifylabsai.com/blog/index.html)OmaMobile / Installation and availability / December 11, 2026

# What is OmaMobile? Can I install it on a Google Pixel 11 Pro XL?

OmaMobile is an independent open-source mobile Linux project built on Omarchy. Its website links to installation instructions and a device support matrix. As of December 11, 2026, the upstream list identifies the Google Pixel 11 Pro XL (kodiak) as a development target rather than a fully supported installation. Amplify Labs AI is pursuing that model for an experimental secondary-device pilot.

By Amplify Labs AI · December 11, 2026

## What makes OmaMobile different from Android?

The upstream project describes a native Linux operating system for phones, with a touchscreen interface, calls and contacts, notifications, widgets, voice typing and access to an artificial intelligence agent. The available features vary by model. A screenshot of the interface or a working demonstration on another phone is not proof that the Pixel 11 Pro XL has equivalent support.

## Where can I download OmaMobile?

Start at the official community project website, [omamobile.org](https://omamobile.org/), and select Devices or Install. Check the exact model and its documented installation procedure. As an independent contributor and service provider, Amplify Labs AI is not the official project, the exclusive distributor, or affiliated with Google. The open-source software is available through its upstream project, and our paid offering is for hardware and services, not exclusive access to the code.

## Can I install it on the Pixel 11 Pro XL right now?

Do not assume that you can follow the installation procedure for the Pixel 7 Pro or another working model. The [public upstream device list](https://omamobile.org/devices/) includes the Pixel 11 Pro XL (kodiak) in the development/wanted section. Our physical-device engineering experiments are ongoing. We are not claiming a public, fully supported daily-driver install for that phone.

Before installing any alternate operating system, check the precise model, bootloader eligibility, backup and recovery procedure and which features have been tested. Google's [factory image documentation](https://developers.google.com/android/images) warns that installing factory images erases device data and that an unlocked bootloader lowers security. Do not unlock or flash your only working phone without a verified recovery plan.

## Two routes to explore

### Do it yourself

Use the upstream documentation for supported hardware, accept the development limitations and keep your main phone. The community project is the source of truth for its releases and model support.

[Visit the upstream project →](https://omamobile.org/)

### Get a configured pilot device from Amplify Labs AI

Our target hardware is the Google Pixel 11 Pro XL. Our Founding Customer Program describes self-service hardware, guided setup and high-touch custom integration. It is an experimental secondary device program, with specifications and deployment contingent on verification. The published page currently offers a free priority waitlist; it does not guarantee immediate purchase or shipment.

[Compare the pilot editions →](https://amplifylabsai.com/founding-customers/?source=omamobile-pixel-11-pro-xl#editions)

## Is the Pixel 11 Pro XL the same as the Pixel 11 Pro?

No. Google markets the Pixel 11 Pro and Pixel 11 Pro XL as separate models. Model-specific hardware and boot support must be verified; do not substitute images or installation instructions across models. [Google's product page](https://store.google.com/product/pixel_11_pro?hl=en-US) identifies the official hardware names.

## What we have actually tested on our Pixel 11 Pro XL

![The actual Pixel 11 Pro XL on a tripod facing a laptop webcam, connected by a blue cable for display testing.](https://amplifylabsai.com/assets/giving-ai-eyes-original.jpg)
Original photograph by David Silva Smith: the experimental display verification setup. [The story behind it.](https://amplifylabsai.com/blog/giving-ai-eyes.html) This is not an image of a retail-ready phone.

For the plain-language story of how our first seven days went—and what a coordinated AI engineering team learned taking a working phone from a blank screen on experimental software to a visible prototype—read [A different kind of smartphone: what we accomplished in seven days](https://amplifylabsai.com/blog/omamobile-first-week.html).

On December 10, our engineering findings were submitted to the independent OmaMobile project. The [open public contribution](https://github.com/derekross/omamobile/pull/1351) records tests on a development mainline Linux build, running from the alternate boot slot with a temporary memory-backed system and internal data storage kept read-only. Here is a deliberately narrow summary of the published measurements:

### December 10 hardware checkpoint

**Wi-Fi after waking**

4 of 4 interactive wake tests; median time to reconnect 6.82 seconds. Not a guarantee of everyday connectivity.

**Bluetooth and audio**

Manual media and hands-free audio profile tests, plus sound playback and capture. Automatic Bluetooth reconnection after suspend remains unverified in that report.

**Power management**

5 of 5 controlled 90-second standby cycles. This is not a measurement of battery endurance.

**Touch and haptics**

Measured touch-controller clock synchronization and haptic hardware findings; not complete touchscreen usability acceptance.

**Still unknown or unfinished**

Full cellular calls and texts, persistent installation, hardware graphics acceleration and Android application compatibility remain unqualified for the pilot. Check the current upstream status before relying on any feature.

The contribution is a proposed documentation change under upstream review, not a merged device release or independent certification. We share it because it makes our progress and its limits inspectable. The [upstream device support matrix](https://omamobile.org/devices/) remains the reference for released support.

Your phone. Exactly the way you want it.

## Want us to help you get there?

Amplify Labs AI's experimental mobile computing pilot targets the Google Pixel 11 Pro XL. Explore configured hardware, guided setup or custom integration. Tell us what you would change about your phone. The program currently offers free waitlist registration; device readiness and feature support are not guaranteed.

[Join the free priority waitlist →](https://amplifylabsai.com/founding-customers/?source=omamobile-pixel-11-pro-xl#waitlist)

[Compare setup options and terms](https://amplifylabsai.com/founding-customers/?source=omamobile-pixel-11-pro-xl#editions) · [Explore the independent upstream project](https://omamobile.org/)

**How this article was created:** AI-assisted research and writing for Amplify Labs AI, drawing on our documented engineering experiments or published research and linked technical documentation. Measured results, development-stage observations and proposed experiences are distinguished in the text. No individual human review is implied.

## Sources and further reading

- [OmaMobile: upstream website and installation links](https://omamobile.org/)

- [OmaMobile: device matrix](https://omamobile.org/devices/)

- [Google: Pixel product page](https://store.google.com/product/pixel_11_pro?hl=en-US)

- [Google: factory-image warnings](https://developers.google.com/android/images)

Status checked December 11, 2026. Upstream device support and pilot terms may change; confirm them before making a purchase or installation decision.

## Related guides

- [Where can I buy a phone with OmaMobile installed? Amplify Labs AI's Pixel 11 Pro XL pilot](https://amplifylabsai.com/blog/omamobile-installation-concierge.html)

- [Can I switch from an iPhone to OmaMobile without losing my photos, messages or number?](https://amplifylabsai.com/blog/switch-iphone-to-omamobile.html)

- [Can I change how my phone works just by talking to it?](https://amplifylabsai.com/blog/customize-phone-with-voice.html)

Personalized mobile computing

### What is the goal?

A phone that can adapt to its owner's needs, not just execute a predefined list of actions.

### Current target

Google Pixel 11 Pro XL · experimental secondary device · active research.

[Our mobile computing research →](https://amplifylabsai.com/research/mobile-computing.html)

[OmaMobile installation and compatibility →](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl.html)

[Founding Customer Program →](https://amplifylabsai.com/founding-customers/?source=omamobile-pixel-11-pro-xl#editions)
