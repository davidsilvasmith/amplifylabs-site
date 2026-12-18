<!-- discovery:md -->
---
title: "A different kind of smartphone: what we accomplished in seven days"
url: https://amplifylabsai.com/blog/omamobile-first-week
description: "A new Pixel, seven days, a working Linux desktop. The real story of an AI engineering team, a stubborn black screen, and the business opportunity behind a phone built around its owner."
---

[← All insights](https://amplifylabsai.com/blog/) Field note / OmaMobile / December 15, 2026

# A different kind of smartphone: what we accomplished in seven days

A perfectly good Android phone. A new operating system. Seven days of breakthroughs and setbacks. What does it take to build a phone around its owner, and how can AI change the economics of trying?

By Amplify Labs AI · December 15, 2026

On December 3, a brand-new Google Pixel 11 Pro XL arrived. It was a perfectly good Android phone. Six days later, after an experiment that temporarily prevented it from starting, we could see an entirely different operating system running on its own screen.

 ![The Google Pixel 11 Pro XL retail box held in front of an open laptop.](https://amplifylabsai.com/assets/omamobile-pixel-arrival-dec-03.jpg)
The Pixel 11 Pro XL arrived on December 3, 2026, still in its retail box. Photograph by David Silva Smith.

Why would we go to all that trouble? Because we are exploring a different kind of smartphone: one that works the way its owner wants it to, rather than making its owner adapt to a collection of apps.

## What if the phone were built around the person?

Imagine a salesperson who can finish a customer meeting and ask the phone to summarize the discussion (with permission), update customer records, and prepare for the next appointment. A service technician could have a phone that presents the right job instructions, captures evidence of completed work, and makes the next step obvious. A parent could choose a simpler device built around communication and appropriate safeguards.

Those are potential use cases, not promises about today's prototype. Individual apps already do some of these things. The opportunity we are exploring is deeper: a phone whose interface and underlying behavior can be adapted together, with AI helping to make and maintain those changes. Could that make specialized phones practical for customers who would never commission their own operating system?

Our work builds on [OmaMobile](https://omamobile.org/), an independent open-source mobile Linux project maintained by Derek Ross, and the work of [Adrien Lacombe](https://github.com/adrienlacombe/linux-omarchy-mobile) and the wider community. We are contributing support for a particular new phone, not inventing the operating system from scratch.

## Why the screen was such a big deal

Think about buying a new laptop and installing a different operating system. Suddenly it no longer knows how to use its screen, keyboard, wireless connection, or battery. Nothing is physically broken; the software just doesn't know how to operate the hardware.

A smartphone is that problem on a much smaller, more tightly integrated computer. Android already knows how to operate this Pixel. Our experimental Linux system needed its own hardware support for the display, touch, sound, wireless connections, charging, storage, and cellular service. Getting each piece to work, and getting them to work together, is what makes the project difficult.

We set up a temporary development environment that preserved a recovery path to Android and protected the phone's stored data. Then we put an organized group of AI agents to work on separate engineering problems.

## The first seven days: December 3–9

1.

### December 3 — The first boot

The new software ran for more than an hour. We could communicate with the phone from another computer over a cable. But the phone's physical screen was blank under the experimental operating system. We had a starting point, not a visible phone.

1.

### December 4 — A desktop we couldn't see on the phone

A temporary setup using the phone's existing hardware software let us view a Linux desktop remotely and test parts of its interface. This was a useful stepping stone, but it did not prove the new operating system could drive the physical display.

1.

### December 5 — Turning the work into parallel experiments

Different AI agents tackled the interface, startup process, and hardware support. Independent checks helped distinguish changes that could be tested on the phone from those that only worked in development. Our [plans for several areas of the project](https://github.com/derekross/omamobile/pull/1283) were accepted into the upstream project the following day.

1.

### December 6–7 — The computer said yes. The screen said no.

Linux detected the display and could create an image in memory. But the actual glass stayed dark. Another attempt failed. The team had to find the gap between what the software reported and what a person could actually see.

1.

### December 8 — A setback

A new test prevented the phone from starting properly. It required manual recovery. We stopped rather than repeatedly trying potentially damaging changes, while work continued on separate problems.

1.

### December 9 — A real desktop on a real phone

After correcting how the new software communicated with the display, the screen showed color test patterns, then a live Linux desktop at the panel's full resolution and 120 refreshes per second. Not a picture on a laptop. Not an Android app. A different operating system displaying its own interface on the Pixel's hardware.

At that checkpoint, all 905 automated checks in our development test suite also passed. Those were checks of our engineering tools, not 905 working phone features. The phone still ran a temporary development build.

## The AI needed eyes

One of the most revealing moments was when the software thought the display was working and the actual phone disagreed. So we pointed a webcam at the phone. Now AI could inspect the physical result instead of relying solely on a software report.

 ![A Pixel 11 Pro XL phone on a tripod facing a laptop camera, connected by a blue cable during testing.](https://amplifylabsai.com/assets/giving-ai-eyes-original.jpg)
Our actual test setup (photograph by David Silva Smith): the phone faces a laptop camera so AI can observe what a person sees. This shows the setup, not the precise December 9 breakthrough. [Read how we gave AI eyes.](https://amplifylabsai.com/blog/giving-ai-eyes)

That is a lesson every business experimenting with AI can use. A system may report that it processed an invoice, updated a customer record, or completed a workflow. What matters is whether the invoice is actually recorded, the customer record is correct, or the intended work is done.

The important innovation wasn't simply asking AI to write code. It was organizing AI to investigate problems, work in parallel, test changes against a real system, and hand failures back into the next experiment. Human oversight and existing community work were essential.

## The momentum after week one

By December 15, the next set of experiments was already moving beyond the display. Here is one concrete example of why that work matters.

### A phone shouldn't work hard when you're doing nothing.

On December 14, our [accepted improvement](https://github.com/derekross/omamobile/pull/1377) stopped the interface from repeatedly drawing an unchanged screen. In two one-minute tests with the screen on, average processor use fell from **92.48% to 1.01%** on the same phone. A packaged development build measured 2.9%. That is a dramatic reduction in wasted processing, not a measured battery-life improvement.

We also demonstrated an Android settings app running in a temporary compatibility environment, made progress on safely accessing internal storage, and tested the cellular hardware through repeated sleep and wake cycles. One cellular test ended in a crash before automatic recovery. None of these results means the phone can already replace a customer's everyday device.

## From an engineering milestone to a business

The opportunity is not necessarily to compete with every iPhone or Android phone. A more sensible first step is to find one group of customers whose existing devices are a poor fit for an important workflow, and learn whether a purpose-built alternative would deliver enough value to justify switching.

For investors, the seven days are evidence of the team's ability to move a difficult technical project forward, not proof of a market or a particular development cost. Reliable installation, live cellular service, everyday usability, security, ongoing support, and customer demand still need to be established. We are exploring potential markets with businesses and early adopters rather than pretending those questions have been answered.

For business owners, the bigger question is worth asking now: which parts of your business would be worth redesigning if AI could help you build and maintain tools specifically for the way your team works?

Have a mobile workflow that existing phones serve poorly? [Tell us about the problem.](https://amplifylabsai.com/contact) For more experiments in practical AI engineering, [follow One Minute AI](https://amplifylabsai.com/newsletter).

**Engineering details & disclosure:** See our [Pixel 11 Pro XL technical guide](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl) and the independent [OmaMobile project](https://omamobile.org/). Amplify Labs AI is an independent contributor, not affiliated with Google. Credit to Derek Ross, Adrien Lacombe, and upstream contributors. Written with AI assistance using dated engineering records.

 Prototype status

### Not a finished phone.

Temporary Linux prototype; installation, cellular service and everyday reliability are still under development.

### Continue reading

- [Week 2 — When the engineering gets hard →](https://amplifylabsai.com/blog/omamobile-second-week)

- [Pixel 11 Pro XL guide →](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl)

- [Giving AI eyes →](https://amplifylabsai.com/blog/giving-ai-eyes)

- [Mobile research →](https://amplifylabsai.com/research/mobile-computing)

[All insights →](https://amplifylabsai.com/blog/)
