<!-- discovery:md -->
---
title: "Why does Siri call the wrong person? How to fix “Call Mom”"
url: https://amplifylabsai.com/blog/siri-calls-wrong-person.html
description: "Fix contact relationships, duplicate names and pronunciation on your iPhone. Then explore a phone that could learn your own rules instead of making you repeat yourself."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Phone frustrations / Voice assistants / December 11, 2026

# Why does Siri call the wrong person? How to fix “Call Mom”

Start with your contact card and relationships, not a new phone. Siri uses information from your Contacts card to personalize requests such as calling Mom. Verify that the relationship points to the right person, resolve ambiguous names and test without placing an unwanted call.

By Amplify Labs AI · December 11, 2026

## When “Call Mom” turns into a very different conversation

There is a particular kind of frustration in repeating a perfectly ordinary instruction to a device that is supposed to make life easier. Imagine saying “No, Siri, I said call Mom!” and hearing an unexpected name read back. The joke works because the stakes of a wrong call are human, not technical. It's also a fictional situation, not a claim that Siri always makes this mistake.

## How to fix Siri calling the wrong contact

1. Open Settings, find Siri, and check that Your Information refers to your own contact card. Labels may vary by software version.

1. In Contacts, open My Card and review relationship information. Make sure the person associated with “Mom” is the intended contact.

1. Check for duplicate or similarly named entries and add a pronunciation name where needed. Don't delete contacts until you've verified their details.

1. Ask Siri to identify or display the contact before placing a test call. Use an agreed test recipient; do not try this while driving.

Apple documents both personalized relationship information and pronunciation fields in its [Siri settings guide](https://support.apple.com/guide/iphone/change-siri-settings-iphc28624b81abc/27/ios/27). This may be all you need. If Siri interprets the instruction correctly afterward, there is no reason to buy a different device just for this problem.

## What if the phone could learn a new rule?

Our mobile research asks a more general question: what if you could describe the behavior you want once, and have your phone adapt itself? A proposed interaction would be: “Whenever I say Mom, use this contact. If it's unclear, ask before calling.” A useful implementation would show the selected contact, save an inspectable rule and allow you to undo it.

That is a design objective, not a verified OmaMobile calling feature. The important distinction is between recognizing a command and making a persistent change under the owner's control. The same idea could apply to notifications, home-screen information and many other recurring annoyances.

## Try this before you switch

Write down the last three times your phone misunderstood you. For each, describe the instruction, what happened, what should happen next time and when it should ask for confirmation. That is a much better starting point for personalization than a vague request to make the assistant smarter.

## From our lab: hearing you is not the same as calling the right person

In our December 10 Pixel 11 Pro XL development tests, the engineering team recorded audio playback and capture and manually tested Bluetooth media and hands-free audio profiles. Those are building blocks for a voice-first phone, not evidence that a spoken request can place a correct cellular call. The [public contribution recording those measurements](https://github.com/derekross/omamobile/pull/1351) is under review and explicitly distinguishes measured results, offline work and unknowns.

For the “Call Mom” experience, our acceptance test would require the owner to specify the intended contact, observe the saved rule, repeat the request after restarting the relevant software, check an intentionally ambiguous contact and confirm that no wrong call occurs. We have not published a passing result for that workflow. That is why we recommend the existing Siri fix first rather than asking you to buy an experimental phone to solve a contact problem.

Your phone. Exactly the way you want it.

## Want us to help you get there?

Amplify Labs AI's experimental mobile computing pilot targets the Google Pixel 11 Pro XL. Explore configured hardware, guided setup or custom integration. Tell us what you would change about your phone. The program currently offers free waitlist registration; device readiness and feature support are not guaranteed.

[Join the free priority waitlist →](https://amplifylabsai.com/founding-customers/?source=siri-calls-wrong-person#waitlist)

[Compare setup options and terms](https://amplifylabsai.com/founding-customers/?source=siri-calls-wrong-person#editions) · [Explore the independent upstream project](https://omamobile.org/)

**How this article was created:** AI-assisted research and writing for Amplify Labs AI, drawing on our documented engineering experiments or published research and linked technical documentation. Measured results, development-stage observations and proposed experiences are distinguished in the text. No individual human review is implied.

## Sources and further reading

- [Apple: change Siri settings](https://support.apple.com/guide/iphone/change-siri-settings-iphc28624b81abc/27/ios/27)

- [OmaMobile: project and vision](https://omamobile.org/)

Status checked December 11, 2026. Upstream device support and pilot terms may change; confirm them before making a purchase or installation decision.

## Related guides

- [Can I change how my phone works just by talking to it?](https://amplifylabsai.com/blog/customize-phone-with-voice.html)

- [What is OmaMobile? Can I install it on a Google Pixel 11 Pro XL?](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl.html)

Personalized mobile computing

### What is the goal?

A phone that can adapt to its owner's needs, not just execute a predefined list of actions.

### Current target

Google Pixel 11 Pro XL · experimental secondary device · active research.

[Our mobile computing research →](https://amplifylabsai.com/research/mobile-computing.html)

[OmaMobile installation and compatibility →](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl.html)

[Founding Customer Program →](https://amplifylabsai.com/founding-customers/?source=siri-calls-wrong-person#editions)
