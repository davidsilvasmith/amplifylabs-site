<!-- discovery:md -->
---
title: "Stop asking AI to try harder. Start telling it how to win."
url: https://amplifylabsai.com/blog/iterative-ai-quality-engineering.html
description: "A practical quality loop: define success, retain the best artifact, improve targeted weaknesses and verify whether the new version is actually better."
---

[← All insights](https://amplifylabsai.com/blog/index.html)AI methods / Summer 2026 experiments / Published December 9, 2026

# Stop asking AI to try harder. Start telling it how to win.

Why a definition of excellent, a saved champion and targeted revisions can matter more than asking for a longer answer.

By David Silva Smith · Amplify Labs AI

“Make it better” is a wonderful instruction if you want another version. It is a terrible definition of better.

When an AI rewrites an article, creates a new image or revises a presentation, it can fix one problem and quietly introduce three others. The first draft may look polished. The fifth may look different. Neither proves the work improved.

The remedy is to make improvement observable: agree on what good looks like, preserve the best version and compare each challenger with it.

During the summer of 2026, I spent a lot of time experimenting with ChatGPT from my iPhone. I wanted more than a fast, plausible answer. I wanted the system to invest effort in making something genuinely excellent. Two ideas kept coming up: make it review and improve its own work, and define quality with an explicit evaluation matrix.

These experiments were not a controlled study of model intelligence. They were practical attempts to solve a frustrating problem: the first response often looks finished long before it is actually good enough. Asking for more thinking can help, but additional reasoning has little value if it is not directed toward a better result.

**The principle:** Give the AI a definition of excellent, a way to compare alternatives, permission to revise, and a reason to stop. Optimize the artifact, not the amount of thinking.

## 01. Make quality specific.

“Make it amazing” is a goal, not an evaluation method. A useful matrix names the dimensions that matter, assigns priorities, and defines what evidence would support a strong score. It should also include non-negotiable requirements that cannot be traded away for aesthetic or other improvements.

For a creative project, the categories might be emotional impact, originality, clarity, fidelity to the subject, and execution. For a software project, they might be correctness, robustness, usefulness, maintainability and efficiency. Set the weights before reviewing the work, so the criteria do not move to accommodate the latest output.

| Example evaluation matrix | Weight | Evidence to look for | Goal and audience fit | 30 | Does the artifact achieve the intended outcome for the intended audience? | Clarity and coherence | 20 | Can a first-time viewer or reader understand it? | Execution quality | 25 | Inspect the actual work against suitable references or tests. | Accuracy and fidelity | 15 | Check claims, constraints and required details. | Originality and restraint | 10 | Does each creative choice earn its place? |
This is an illustrative general-purpose matrix. The original September 2 painting rubric used a different set of seven weighted criteria; see the companion case study.

## 02. Keep a champion.

One of the most useful patterns was to retain the strongest artifact rather than blindly replace it with whatever the next round produced. The current champion is the baseline. Identify its highest-value weaknesses, protect what already works, and generate a challenger. Compare both using the same criteria. Promote the challenger only if it is demonstrably better overall and passes every hard requirement.

The September birthday painting records are an especially clear example. The project had a saved champion, a 100-point assessment, a next-iteration prompt and an archive for superseded versions. The instruction was to preserve 90% of the current champion, not start over on every round. [Read the documented case study →](https://amplifylabsai.com/blog/birthday-painting-champion-method.html)

## 03. Make the loop observable.

1. Define the objective, audience, constraints and hard-fail conditions.

1. Draft the matrix and establish a baseline artifact.

1. Inspect the actual artifact and score it with reasons and evidence.

1. Select one or two changes with the greatest expected benefit.

1. Produce a challenger, rather than merely describe a future change.

1. Compare it against the champion, retain the better version, and record why.

1. Repeat only while there is an identifiable improvement opportunity; stop at the quality gate, plateau or genuine blocker.

## 04. Challenge the reviewer.

I wanted a second AI to critique the first AI's work adversarially. On my phone, I had not figured out a reliable way to connect the two into an automated loop. Asking one model to play the role of a skeptical reviewer was a useful approximation, but it was not independent review. It could reproduce its own blind spots or inflate scores to satisfy the prompt.

The next step is to separate the creator and reviewer, use a fresh context where practical, and give the reviewer the actual artifact, the fixed requirements and the matrix. Ask for evidence of specific defects, not a general impression. Where an objective test is possible, prefer it to a model's self-assessment. Human or audience evaluation remains important for subjective work.

## A reusable quality-loop prompt

This is a new public adaptation of the method, not a verbatim recovered summer prompt.

```
Do not stop at the first plausible result. First identify my real objective, the audience, and the non-negotiable requirements.

Create a weighted 100-point quality matrix with observable criteria. Identify the hard-fail conditions separately. Produce an initial artifact and save it as the current champion.

For each iteration:
1. Inspect the actual champion against the matrix. Cite concrete evidence, not just a score.
2. Identify the highest-value one or two weaknesses. Protect successful elements.
3. Produce a challenger with targeted changes.
4. Run the hard-fail checks and compare both artifacts against the unchanged matrix.
5. Replace the champion only if the challenger is materially better. Record the changes, evidence and remaining weakness.

If available, obtain an independent critique from a separate model or reviewer who has not seen your previous assessment. Resolve material findings or explain why they remain open.

Continue while meaningful improvements can be demonstrated. Stop when the agreed acceptance criteria are met, improvement has plateaued, or an external dependency prevents progress. Do not invent tests, completed iterations, scores or independent reviews.

Deliver the best actual artifact and a concise account of what improved and what remains uncertain.

```

## What longer thinking does not prove

I recall spending a very large amount of model effort on these summer creative projects, possibly billions of tokens across the work. I do not have contemporaneous usage logs to substantiate that estimate. Nor do I have a controlled comparison showing the extra tokens caused a particular improvement. More computation can be wasted on repetition, score inflation or minor edits. The objective is an observable quality gain per unit of effort, not an impressive token count.

Do not interpret a minimum-round instruction as proof that the model executed those rounds. A web chat may produce one answer and stop, even if its prompt asks for many cycles. Ask for retained artifacts and a review trail; for truly unattended execution, use an appropriate agent and tools that can actually perform the loop.

These ideas now appear in our production workflow for films and our longer-running engineering systems. See [how the workflow evolved beyond the browser](https://amplifylabsai.com/blog/web-to-computer-use-loops.html).

**Evidence and limitations.** Sources: founder's retrospective account of summer 2026; dated August birthday production notes; September 2 narrative-painting repository containing the assessment and iteration prompt; related December production records. The generalized matrix and prompt are newly written teaching examples.

Try a small quality loop

1. Define three things that a good result must do.

1. Save the first useful version instead of overwriting it.

1. Fix one significant weakness, compare both versions, and keep the better one.

1. Stop when additional work no longer creates meaningful improvement.

See an actual [painting assessment](https://amplifylabsai.com/blog/birthday-painting-champion-method.html) and [film production case](https://amplifylabsai.com/blog/omamobile-teaser-making-of.html) for two different uses of this method.

[Get one useful AI technique each week with One Minute AI →](https://amplifylabsai.com/newsletter.html)

Series / Iterative AI quality engineering[Stop asking AI to think harder. Give it a quality loop.](https://amplifylabsai.com/blog/iterative-ai-quality-engineering.html)[The champion method: an AI painting for Julie's birthday.](https://amplifylabsai.com/blog/birthday-painting-champion-method.html)[A birthday song and the challenge of making AI more creative.](https://amplifylabsai.com/blog/birthday-song-ai-creative-iteration.html)[From ChatGPT on my iPhone to autonomous quality loops.](https://amplifylabsai.com/blog/web-to-computer-use-loops.html)

### Related research
[OmaMobile: the finished film and its production prompt](https://amplifylabsai.com/blog/omamobile-teaser-making-of.html)[Assess-mode instructions](https://amplifylabsai.com/blog/assess-mode-custom-instructions.html)[Project history, 2023–2026](https://amplifylabsai.com/blog/building-with-ai-2023-2026.html)[Autonomous engineering and orchestration](https://amplifylabsai.com/research/orchestration.html)
Historical records, retrospective observations, and proposed methods are identified separately. Private creative material is not included.
