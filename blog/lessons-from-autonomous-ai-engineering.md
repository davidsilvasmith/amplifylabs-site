<!-- discovery:md -->
---
title: "I built an AI workforce. Then it made me wait 45 minutes."
url: https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering
description: "Seven management lessons from an autonomous AI engineering team: protect human time, eliminate waste and verify results. Includes a practical AI-team audit."
---

[← All insights](https://amplifylabsai.com/blog/)Field notes / Agent systems / December 8, 2026

# I built an AI workforce. Then it made me wait 45 minutes.

The hardest part of an autonomous AI workforce wasn't getting it to write code. It was learning to manage it.

By David Silva Smith · Amplify Labs AI

During a phone experiment, I waited about 45 minutes while my AI agents compiled a kernel. I had built the system so it could work while I did other things. Somehow, I was waiting for my employees.

Apparently, I had become the intern.

That moment exposed a management problem that has very little to do with how intelligent an AI model is. An organization can be full of brilliant workers and still waste everyone's time.

Three separate observations from our engineering logs

- **45 minutes:** one human wait during a kernel build.

- **Roughly 40%:** estimated wall-clock time spent on unnecessary recompilation across five cycles.

- **Seven:** reported consecutive hands-free engineering cycles in a later recovery experiment.

These are different observations, not a controlled productivity comparison or proof that the phone is finished.

We wanted to see what happens when specialized AI agents work on a difficult engineering problem for hours and days, not just for the duration of a chat. Our testbed is an ongoing open-source effort to bring Linux to a Pixel 11 Pro XL and explore a more capable, voice-first mobile computer.

The work combines planning, parallel development, real device experiments, independent review and persistent project records. It has produced useful software and surfaced a surprising number of familiar organizational problems: duplicated effort, poor prioritization, wasted machine time and ambiguous definitions of done.

## Two snapshots from the experiments

Initial software-development campaign

### 45 engineering waves

865 passing Python tests, 39 compiled ARM64 binaries and a compiled Android companion app, as reported in the campaign log. These are software artifacts and test results, not proof of full phone functionality.

Subsequent hardware engineering campaign

### 43 hours, 44 minutes

32 engineering cycles recorded in a separate multi-day run. Work included device experiments, review and upstream contributions. The campaign still had unresolved hardware blockers at its cutoff.

The point is not that AI finished a smartphone in a weekend. It did not. The interesting result is that an AI organization can sustain a complex engineering effort, surface evidence, and improve its own working methods.

## 01. AI should wait for humans.

During a hands-on phone test, I waited about 45 minutes while agents compiled a kernel. That was backwards: I had other things to do. We changed the workflow to prepare builds and recovery images in advance, then request narrowly scoped human actions only when the necessary artifacts were ready.

**Try this:** Track human waiting time and unnecessary interruptions. Batch questions, prepare decisions with evidence, and keep independent work moving when a human is unavailable.

## 02. More intelligence, not just more attempts.

One display-driver investigation consumed roughly eight hours and 25 commits across five cycles using Gemini 4 Hydrogen. A subsequent Gemini 4 Carbon diagnostic pass identified three plausible root causes in about 48 minutes. Later device experiments revealed additional problems, so the diagnosis was not a completed fix or a controlled model benchmark.

The model name in a plan was not enough evidence for us. We went back to the execution records to separate the model supervising a workflow from the model actually running the diagnostic. The records support Hydrogen for the stalled cycles and a direct Carbon command for the 48-minute diagnostic; they do not establish that Gemini 4 Neon supervised that work. We now treat requested model, executing route, elapsed time, test outcome and measured cost—or “unavailable” when the provider does not expose it—as separate fields.

We added a rule to escalate stalled hardware investigations to a stronger diagnostic model after two cycles without evidence of progress. A second safeguard was needed later: stop repeated escalation when the same physical dependency remains unavailable.

**Try this:** Route routine work economically. Escalate on evidence of a stall, not merely elapsed time. Record which model actually executed the escalation rather than inferring it from the supervisor or prompt. Stop retrying when the next step genuinely requires outside input.

## 03. Feedback should improve the organization, not just the output.

Open-source review is an unusually useful feedback loop. When maintainers requested changes, the team was instructed to extract reusable lessons, apply them to other outstanding contributions, and persist them in a shared engineering playbook. Independent reviewers then checked new work against those lessons.

Our initial review cohort had 7 of 19 contributions approved or merged on first review, 8 requiring author fixes, and 4 awaiting maintainer device testing. This was a baseline, not evidence that acceptance rates subsequently improved.

**Try this:** Turn recurring review comments into checklists and examples. Measure first-pass acceptance, repeated defects and time to resolve feedback.

## 04. Automate improving the work.

A process audit estimated that unnecessary full kernel recompilation consumed roughly 40% of wall-clock time across five cycles. Agents introduced persistent build caches, targeted builds and periodic bottleneck reviews. They also identified redundant offline testing and contention for access to the physical phone.

**Try this:** Reserve time for the system to examine its own process. Measure queue time, rework, duplication, and the time between an idea and a verified outcome. Fix the largest bottleneck before adding more workers.

## 05. Define done in terms of evidence.

Code that looks right, tests that pass on a workstation, a compiled binary and a working feature on a physical device are different things. The mobile project made that distinction unavoidable. A display driver could register successfully while the physical screen remained black; a network interface could come up without establishing reliable everyday connectivity.

We track five stages: simulated, offline-tested, compiled, hardware-verified, and accepted upstream. Each claim needs evidence appropriate to its stage.

**Try this:** Use acceptance criteria that reflect the actual user outcome. A report generated is not necessarily a report trusted; an automated workflow running is not necessarily delivering the intended result.

## 06. Recovery is a feature.

Repeated physical restarts interrupted the unattended engineering loop. We prioritized automated recovery and reported seven consecutive hands-free engineering cycles, including recovery from a real kernel fault. A later suspend experiment exposed a different failure mode that still required human intervention.

**Try this:** Design checkpoints, recovery paths and bounded retries before scaling autonomy. Keep irreversible actions and genuine human sign-offs subject to appropriate oversight.

## 07. Optimize for outcomes, not activity.

More pull requests are not necessarily more working hardware. We asked the team to review other contributors' work, incorporate compatible improvements with attribution, coordinate overlapping changes, and defer to better existing solutions. In one case, we closed our own overlapping proposal in favor of another contributor's draft.

**Try this:** Reward verified outcomes, not tokens, tasks, commits or documents produced. Treat collaboration and learning as productive work. Respect licenses, contributor requirements and maintainers' review processes.

## What this means for business leaders

The same principles apply to a finance workflow, customer-service operation or research team. Start with one recurring problem. Establish a baseline. Give agents defined roles and permissions, require evidence of the result, and record the lessons from failures. Expand only when the workflow demonstrates repeatable value.

Useful measures include verified cycle time, human intervention time, first-pass acceptance, rework, reliability and total cost per accepted outcome. No single model score can substitute for these operating measures.

## What remains open

These are early field observations from our internal experimental logs, not independently audited productivity results or a controlled comparison of models. The mobile port remains unfinished; robust display, power, cellular and daily-use reliability still need work. We are continuing to test whether these practices generalize across projects.

Public context: [OmaMobile](https://omamobile.org/) and [David's public project contributions](https://github.com/derekross/omamobile/pulls?q=is%3Apr+author%3Adavidsilvasmith). The numerical snapshots above come from our December 4–8 engineering logs, not from a public benchmark.

**Our central takeaway:** The next opportunity is not simply better prompts or more agents. It is designing AI organizations that can deliver, recover, learn and improve with less human coordination.

## One Minute AI: audit your AI workforce

Try this with an existing automated workflow or a small team of AI agents. Start with a single costly bottleneck.

Review this workflow as an operations manager. Define the result the user actually needs and the independent evidence that would prove it happened. Identify where people wait for AI, where work is duplicated, where failures recur and where AI reports activity without results. Rank the three largest avoidable bottlenecks by evidence and impact. Run the cheapest safe check on the leading one, recommend one change, and define how to measure whether it helped. Keep a record of reusable lessons. Do not treat more tasks, tokens or commits as success.

Compare one week before and after a small change: human waiting time, verified completions, recurring errors and rework. Use comparable work; do not mistake faster builds for better user outcomes.

[Get one useful AI technique each week with One Minute AI →](https://amplifylabsai.com/newsletter)

[Explore a measurable AI pilot →](https://amplifylabsai.com/services#pilot)[Explore orchestration research](https://amplifylabsai.com/research/orchestration)

Seven operating principles

### Design for results

1. Protect human time

1. Escalate when evidence stalls

1. Learn from feedback

1. Improve the process

1. Require evidence

1. Build for recovery

1. Optimize outcomes

### Related research

[The AI Chief of Staff](https://amplifylabsai.com/research/chief-of-staff)

[Autonomous engineering](https://amplifylabsai.com/research/orchestration)

[Reimagining the smartphone](https://amplifylabsai.com/research/mobile-computing)

### Research status

Ongoing experiments. Results are reported from internal logs; full hardware parity and production readiness are not claimed.
