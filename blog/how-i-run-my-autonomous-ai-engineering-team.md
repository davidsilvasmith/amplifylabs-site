<!-- discovery:md -->
---
title: "How I Run an AI Engineering Team 24 Hours a Day, Six Days a Week"
url: https://amplifylabsai.com/blog/how-i-run-my-autonomous-ai-engineering-team
description: "My Linux workstation coordinates hardware and software engineering, tests a real phone, learns from reviews, and brings me in for decisions that need a human. Here is the setup."
---

[← All insights](https://amplifylabsai.com/blog/) The Autonomous Organization / Field notes / December 31, 2026

# How I Run an AI Engineering Team 24 Hours a Day, Six Days a Week

My Linux workstation coordinates hardware and software engineering, tests a real phone, learns from reviews, and brings me in for decisions that need a human. Here is the setup.

By David Silva Smith · December 31, 2026

In the first week of my Linux phone project, my AI engineers sometimes needed me several times a day. I'd have to push a button, reset the phone, or tell them to keep going. This week, for the most part, they've just been doing their thing.

That's the result I wanted. I have an engineering team running on an [Omarchy](https://omarchy.org/) Linux workstation 24 hours a day, six days a week. I'm still involved in setting priorities and reviewing contributions, but I don't want to sit there watching it compile software. Here's what I actually use and what I've learned about making it work.

 ![Original test-bench photograph of the experimental phone positioned in front of a laptop camera](https://amplifylabsai.com/assets/giving-ai-eyes-original.jpg)
Our actual test bench: the experimental phone and a laptop camera give the AI engineers a way to see the physical result of their work.

## My current engineering setup

My primary orchestrator is Gemini Ultra's Neon configuration through the AGY CLI, on Omarchy. It mainly delegates to Helium. The normal arrangement is two parallel tracks: one for work that needs the actual phone, and another for software that can be built and tested on the computer. Over the holidays I increased the intelligence available to the team and added a third track.

It can also coordinate work through my existing Claude, AGY, Grok, Codex and Cursor accounts when I have capacity available that I won't need myself. These are tools in the engineering organization, not five engineers all randomly editing the same source tree. The orchestrator decides what work belongs where. The important thing is to know which work has a dependency on the physical phone and what can continue without it.

### Me: priorities and human decisions

Set objectives; review and sign when required

↓ objectives · ↑ decisions and evidence

### AI orchestrator on Omarchy

Gemini Ultra / Neon · AGY CLI · routes work and tracks progress

↓ separate responsibilities

### Hardware track

Physical Pixel tests, camera, microphone, recovery

### Software track

Builds, automated tests, applications, review

↓ verified outcomes

### Evidence and feedback

Test results, reproducible evidence, pull requests, maintainer comments and reusable lessons

Normal two-track setup. I temporarily added a third track over the holidays. The diagram illustrates responsibilities, not a live dashboard or a claim that each worker runs continuously.

## Getting myself out of the testing loop

One of my priorities was to make the team less dependent on me. It already knew how to read and write source code. It needed to be able to tell whether anything had actually changed on the phone.

So I made automated reboots and recovery, along with a laptop camera and microphone on the test bench, a priority. Seeing a real display or hearing audio matters far more than an AI telling me a driver was loaded successfully. Sometimes a human still has to intervene, but the system should first exhaust the safe checks it can perform itself.

Here is an example of the kind of workflow I want. On December 22, the team investigated a Linux deep-sleep failure on the Pixel 11 Pro XL. Three earlier crash reports and two live observations pointed at the same failed register-preservation behavior. The team found an existing upstream Linux fix, applied it, and five targeted checks passed on the physical phone. From the documented root-cause test to the verified fix took 40 minutes. I've written up the [full experiment, including the upstream credit and exactly what was tested](https://amplifylabsai.com/blog/ai-engineers-linux-sleep-bug).

That doesn't mean the phone is finished. It means the organization can take a specific engineering problem, collect evidence, use somebody else's solution where appropriate, and verify the result on real hardware.

## Make code review improve the next contribution

I also have the agents check comments on pull requests and look for lessons they can incorporate into subsequent contributions. I want feedback from open-source maintainers to improve not only the individual change, but our entire engineering process.

For example, [this development-matrix documentation proposal](https://github.com/omamobile/omamobile/pull/1691) keeps work verified on one development device separate from released support. [Another proposal](https://github.com/omamobile/omamobile/pull/1777) reports its desktop tests and explicitly says it wasn't tested on the phone. Those are public, reviewable changes, not completed release features.

I haven't yet measured whether our review-learning process is improving first-pass acceptance. I asked the maintainers for feedback because I want to know whether they see that improvement too. For kernel patches, I use Opus 5.6 in a CLI interactively to help me review and test the changes before I personally decide whether to sign off. Signing is not a job I hand to a background agent.

## How to try this on your own project

If you have a coding agent today, don't start by installing five different models. Start with a real engineering task you can verify. Give one AI a narrow objective and let it work independently on a testable change. Then improve the process:

1. **Separate the work.** If two tasks compete for a scarce test device or shared environment, let one own that resource and route the other to independent work.

1. **Give the agent evidence.** Define the test that will establish the result before it edits the code; use the real application or device where possible.

1. **Keep it running safely.** Establish a checkpoint, a known-good recovery path, and a stopping condition. Escalate when progress stalls, not just because a timer elapsed.

1. **Make review cumulative.** Record useful review feedback in the project, turn repeated mistakes into checks, and measure whether the next change fares better.

1. **Measure human time too.** Count interruptions, repeat failures, rework, and time to verified outcomes. Ten open pull requests aren't necessarily better than one working feature.

### Try this prompt with your engineering agent

> Inspect this project and pick one useful, independently testable improvement. Establish a baseline and the evidence that will prove success. Identify what you can do without me and what truly requires a human decision. Work within the existing permissions and recovery path. When done, report the change, the exact test result, remaining limitations, and one lesson that will make the next task easier. If you get stuck, preserve your work and tell me the precise blocker rather than retrying indefinitely.

The part of the experiment that excites me is not how many agents I can run. It's how much engineering can take place while I'm doing something else. That requires building an environment where the agents can test, recover and learn, and where they know when to ask me for help.

If you're building an AI-assisted engineering or operations team, [explore a measurable pilot with Amplify Labs AI](https://amplifylabsai.com/services#pilot). We'll start with one real workflow, not a stack of new subscriptions.

AI-assisted field note based on my December 31 account of the setup, the documented December 22 physical-device experiment, and the linked public contribution records. The operating schedule describes the intended setup, not measured uptime, autonomous utilization, or an audited productivity comparison.

 The setup

### 1 orchestrator.

2 normal tracks.

Real hardware.

Defined responsibilities, independently testable work, and personal review where it matters.

### Continue reading

- [Engineering the AI engineering system](https://amplifylabsai.com/blog/engineering-the-ai-engineering-system)

- [Seven lessons from autonomous engineering](https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering)

- [How AI engineers fixed a Linux sleep bug](https://amplifylabsai.com/blog/ai-engineers-linux-sleep-bug)

- [Giving AI eyes](https://amplifylabsai.com/blog/giving-ai-eyes)

- [Week 3 device progress](https://amplifylabsai.com/blog/omamobile-third-week)

[The Autonomous Organization series →](https://amplifylabsai.com/blog/#autonomous-organization)
