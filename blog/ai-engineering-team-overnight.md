<!-- discovery:md -->
---
title: "I left my AI engineering team working overnight. Here's what changed."
url: https://amplifylabsai.com/blog/ai-engineering-team-overnight.html
description: "A 14-hour field experiment in autonomous engineering: measured results, open-source contributions, unfinished work and a practical way to delegate outcomes."
---

[← The Autonomous Organization](https://amplifylabsai.com/blog/index.html#autonomous-organization)The Autonomous Organization / Field experiment / December 13, 2026

# I left my AI engineering team working overnight. Here's what changed.

What happens when leaving work for the evening no longer means your projects stop advancing?

Amplify Labs AI · Field notes from David Silva Smith's engineering research

![Pixel 11 Pro XL on a tripod facing a laptop webcam during an earlier display experiment.](https://amplifylabsai.com/assets/giving-ai-eyes-original.jpg)
Original lab photograph by David Silva Smith from our earlier [physical-verification experiment](https://amplifylabsai.com/blog/giving-ai-eyes.html). This is the experimental setup, not a photograph from the overnight run.

At 5 p.m. on December 12, the engineering project was still unfinished. At 7:12 the next morning, it was still unfinished. But the distance between those two points had changed considerably.

We are working on an experimental Linux-based smartphone as part of the independent open-source [OmaMobile](https://omamobile.org/) ecosystem. It is a difficult project: ordinary features such as a responsive interface, a reliable network connection and waking from sleep must all work together on physical hardware.

What interests me just as much as the phone is the organization doing the work. Instead of asking a chatbot to solve individual problems, we give a coordinated group of AI workers an outcome, a priority order, ways to test their work and explicit limits on what they may do.

## What changed overnight

### One overnight engineering window

1. **Evening · investigate**Identify and reproduce unnecessary idle rendering.

1. **Late evening · measure**Verify a software fix on physical hardware and submit it for review.

1. **Overnight · integrate**Stage installation safeguards; exercise application startup and normal system functions.

1. **Early morning · verify**Record repeat sleep/wake tests, network reconnection and remaining blockers.

Selected events from internal engineering records, December 12–13, 2026, Eastern time. The sequence is illustrative of the work, not a minute-by-minute transcript.

The most striking result was a user-interface rendering problem. A 60-second screen-on measurement on our experimental Pixel 11 Pro XL fell from 92.48% processor utilization to 1.01% after a targeted change. A rebuilt test image recorded 2.9%. The change is documented in the [public change proposal and measurement notes](https://github.com/derekross/omamobile/pull/1377); it was proposed, not merged upstream, during the window.

Internal hardware records also show three successful short sleep-and-wake cycles with wireless reconnection, working notification presentation, and speaker and microphone checks. The team prepared a candidate for an independent installation, with safeguards and regression tests, but did not establish a persistent standalone installation.

Three new public change proposals appeared under my account, and two existing proposals were updated. None of our changes merged upstream during this period. Contributions are only one part of the work, and other open-source contributors are building and reviewing the ecosystem alongside us.

## The morning report matters more than the overnight activity

There is a useful difference between “I ran the task” and “here is what changed.” Our morning review asks for a measured outcome, the specific evidence behind it, the next unresolved question, and the decision that actually requires a person. A test suite is evidence of one kind; a feature working on the real device is another. Neither is identical to a customer-ready release.

The work still has major gaps, including independent installation, longer untethered battery testing and native cellular service. The team is not a substitute for experienced human review, and a fourteen-hour observation does not establish general productivity or cost savings.

## What would this look like inside a business?

Imagine a team that can prepare a reconciled report before the morning meeting, investigate a recurring software defect while the office is closed, or compare a set of product ideas against real constraints. Start with one bounded, testable process rather than handing an assistant the keys to the entire company.

A good first assignment has a concrete finish line, approved sources, a review step and an explicit list of actions that remain off limits. The objective is not to keep AI busy overnight. It is to return something worth a person's attention in the morning.

## One Minute AI: try this prompt

Choose one project that could make useful progress without me. Define a measurable outcome, the evidence needed to verify it, the information and tools you are authorized to use, and actions that require my approval. Break the work into independently checkable steps. If something fails, record the reason, try a different safe approach, and stop at any approval boundary. At the next review, show me what changed, what is still uncertain, and the smallest decision I need to make.

**Research status:** These are selected results and lessons from our own experimental work, with AI-assisted drafting and editorial synthesis. We distinguish measured outcomes from proposed business applications. No client results or commercial readiness are implied.

[Get practical AI tips →](https://amplifylabsai.com/newsletter.html)[Bring us a business problem →](https://amplifylabsai.com/services.html#inquiry)

The Autonomous Organization

### Assign an outcome, not a queue of micro-tasks.

Field experiments in organizing AI around real objectives, evidence and responsible human judgment.

### Continue reading

- [How AI cut idle processor load by nearly 99% on a real phone](https://amplifylabsai.com/blog/ai-idle-processor-reduction.html)

- [What happens when humans become the bottleneck?](https://amplifylabsai.com/blog/ai-human-review-bottleneck.html)

- [Teaching AI to know when not to act](https://amplifylabsai.com/blog/ai-autonomy-permission-boundaries.html)

[Autonomous Engineering & Orchestration →](https://amplifylabsai.com/research/orchestration.html)

[All articles in this series →](https://amplifylabsai.com/blog/index.html#autonomous-organization)
