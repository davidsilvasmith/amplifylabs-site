<!-- discovery:md -->
---
title: "From asking AI to think again to checking what it actually built."
url: https://amplifylabsai.com/blog/web-to-computer-use-loops.html
description: "How iterative prompting evolved into AI creator–critic workflows with separate reviewers, saved artifacts and independent verification. Copy the practical review contract."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Agent systems / 2026 research history / Published December 9, 2026

# From asking AI to think again to checking what it actually built.

A history of moving from longer AI responses to repeatable work-and-review loops.

By David Silva Smith · Amplify Labs AI

An assistant can say it reviewed its own work. It can even give itself a higher score after a revision. But where is the original artifact, what changed, and can someone else verify that the new version is better?

These questions connect our early experiments with AI on an iPhone to later research into software and creative workflows that retain actual results and verify changes.

During the summer of 2026, I was trying to get ChatGPT to do more than answer once. I wanted it to spend more effort on a task, evaluate its work against a matrix, find weaknesses and improve the result. Much of my interaction was through my iPhone. I wanted another AI to challenge the first, but I had not worked out a reliable way to connect separate AI reviewers in that mobile workflow.

What started as web-based prompting eventually became a different kind of engineering problem: how to create a loop that can operate on actual artifacts, retain its best work, recover from interruptions and verify that changes are real. There is an important distinction between asking a model to think longer and building a system that can perform more work.

## Four increasingly capable approaches.

| Approach | Strength and limit | Single extended response | Useful for difficult reasoning, but no proof that multiple separate work-and-review cycles occurred. | Iterative web chat | Inspect a result, send feedback and ask for a challenger. Easy to try on a phone, but often needs manual turns and can lose project state. | Separate creator and critic | A fresh context can expose blind spots and score inflation. Manual transfer is possible, but an integrated loop needs orchestration. | Tool-enabled computer-use loop | Can inspect files, execute authorized tools, render, test, compare and checkpoint. It also introduces resource, security, recovery and verification requirements. |
These are not four model settings, and one is not universally better than another. A short factual answer may need only one response. A song, painting, film or complicated software change can benefit from actual revision rounds and independent inspection.

## What I meant by adversarial prompting.

Not a hostile chatbot or an attempt to bypass safeguards. I meant a constructive adversary: a reviewer whose job is to find the strongest reason the current artifact should not be accepted. It should look at the result rather than inherit the creator's confidence. This may involve a separate model, a separate session, an independent human, or objective tests.

A practical creator–critic contract / new example

```
Creator: Produce the actual artifact and state the intended outcome. Preserve the previous champion and provide the evidence needed to inspect both.

Critic: Evaluate independently against the fixed rubric and hard requirements. Do not assume the creator's work is good. Identify the most consequential observable defects, why they matter, and how a successful fix could be verified. Do not manufacture criticism or invent tests.

Coordinator: Give the creator the material findings. Request targeted changes, compare the resulting artifact with the previous champion, and promote it only when the evidence supports improvement. Record unresolved issues and stop when further attempts do not add value.

```

Role-play inside one chat can help uncover alternative perspectives, but it is not independent. Two separate sessions may still share model biases. If the goal is genuinely independent validation, diversify the reviewer when useful and retain objective tests or human judgments.

## A history of the loop, not a claim of invention.

| Checkpoint | What the records establish | March 1, 2026 | Cycle Runner was committed as a software harness for repeated plan, check, commit and reflection checkpoints. It is an early implementation of the surrounding process, not proof that the harness independently generated every improvement. | July 2026 | Our assess-mode instructions formalized goal-aware prompting, alternative approaches, evidence checks and evaluation before answering. | August 2026 | A personal birthday-song and video project was documented. I recall extensive mobile-web creative iteration; the full sequence is not preserved in the available records. | September 2, 2026 | The narrative-painting repository retained a champion, seven-category scoring matrix and next prompt with an explicit iterative quality gate. | December 5, 2026 | The OmaMobile teaser job documented three creative treatments, six rendered versions, two unprimed AI review passes and technical checks of the local final master. |
The summer work and the March software experiment were related strands, not necessarily a linear progression in one codebase. Together they illustrate the recurring idea: make feedback drive the next action, and retain evidence rather than trust a report of success.

## Computer use changes what can be evaluated.

With authorized access to a workstation, a production agent can work against actual images, audio, video or source code instead of describing a hypothetical artifact. The reviewer can inspect the output, request a targeted correction, and check a new rendered version. For software it can run tests, compare diffs and commit checkpoints. For films it can inspect real frames, validate the export and review pacing and sound.

The more autonomy a system has, the more important it becomes to keep permissions narrow, preserve originals, make checkpoints durable, manage compute, prevent duplicate or destructive actions, and distinguish genuine blockers from temporary interruptions. No instruction to “keep looping” should be permission to spend money, publish private data or change unrelated systems.

## The next experiment: measure improvement, not activity.

Compare a single response, a self-review loop and a separate-critic loop on the same tasks, with the same source material and acceptance criteria. Blindly evaluate the final artifacts, count real defects corrected, measure total cost and human attention, and record regressions. A useful result would show when additional iterations improve quality enough to justify their expense — and when they do not. We have not yet established that comparison as a controlled benchmark.

The goal isn't to make AI run forever. It's to make the work get better without needing a human to supervise every intermediate step. Read the [quality-loop method](https://amplifylabsai.com/blog/iterative-ai-quality-engineering.html) and the [operating lessons from the engineering team](https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering.html).

**Evidence and limitations.** Sources: March 1 Cycle Runner repository checkpoint; July assess-mode experiment; August and September creative project records; founder's December recollection of iPhone/web experiments and desired adversarial review; December 5 OmaMobile production records. The creator–critic contract and proposed controlled comparison are new examples.

Choose the level of rigor that fits the work

1. **Ask:** get an answer for a simple question.

1. **Compare:** retain an original and compare a revision for an important draft.

1. **Challenge:** let a fresh reviewer inspect the result without seeing the creator's assessment.

1. **Verify:** for consequential work, examine the actual output, test it independently and retain the evidence.

Start with the lightest useful method. The [Pstack experiment](https://amplifylabsai.com/blog/pstack-ai-engineering-experiment.html) illustrates why adding more engineering process to every task is not automatically beneficial.

[Get one useful AI technique each week with One Minute AI →](https://amplifylabsai.com/newsletter.html)

Series / Iterative AI quality engineering[Stop asking AI to think harder. Give it a quality loop.](https://amplifylabsai.com/blog/iterative-ai-quality-engineering.html)[The champion method: an AI painting for Julie's birthday.](https://amplifylabsai.com/blog/birthday-painting-champion-method.html)[A birthday song and the challenge of making AI more creative.](https://amplifylabsai.com/blog/birthday-song-ai-creative-iteration.html)[From ChatGPT on my iPhone to autonomous quality loops.](https://amplifylabsai.com/blog/web-to-computer-use-loops.html)

### Related research
[OmaMobile: the finished film and its production prompt](https://amplifylabsai.com/blog/omamobile-teaser-making-of.html)[Assess-mode instructions](https://amplifylabsai.com/blog/assess-mode-custom-instructions.html)[Project history, 2023–2026](https://amplifylabsai.com/blog/building-with-ai-2023-2026.html)[Autonomous engineering and orchestration](https://amplifylabsai.com/research/orchestration.html)
Historical records, retrospective observations, and proposed methods are identified separately. Private creative material is not included.
