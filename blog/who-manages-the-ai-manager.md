<!-- discovery:md -->
---
title: "When your AI team stops working, who notices?"
url: https://amplifylabsai.com/blog/who-manages-the-ai-manager.html
description: "A two-line documentation conflict stalled a service supporting our autonomous AI operations. Learn how to design AI workflows that notice failure, recover safely and verify real progress."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Field notes / Reliable AI systems / December 10, 2026

# When your AI team stops working, who notices?

Two lines of documentation stalled a service supporting our AI organization. The lesson applies to anyone who wants AI to do work while they are away.

By David Silva Smith · Amplify Labs AI

At 11:57 a.m., a service supporting our AI Operations Manager completed a run. At 11:58, it failed. A minute later, it tried again. It kept encountering the same problem.

I had built an AI organization to keep projects moving even when I wasn't at my computer. Now I was the one asking why work had stopped.

I asked a separate AI coding agent to investigate, fix the problem and get work moving again. It inspected the service, examined its logs and compared the last successful run with the first failure. Then it narrowed the problem to a conflict in a single project document: a local change adding just two lines could not be reconciled automatically with another version of that file.

Think of two teammates editing the same paragraph in a shared document. Neither edit is necessarily wrong, but somebody has to decide how to combine them. Our service got stuck at that decision, repeatedly.

Reconstructed timeline from the December 10 diagnostic transcript. This shows the reported service failure and diagnosis, not a verified recovery or live dashboard.

## The surprising problem with an AI workforce

Most people think of AI as something that answers a question. Our [AI Chief of Staff research](https://amplifylabsai.com/research/chief-of-staff.html) explores a different idea: an organization that remembers commitments, coordinates specialists and advances projects between conversations. Its Operations Manager helps turn priorities into continuing work.

Once AI is expected to work independently, its failure modes start to resemble those of a business. A team can be full of capable people and still get stuck because a shared process breaks. Making the workers smarter doesn't automatically make the organization more reliable.

**Activity is not progress.** A service can run every minute, consume computing resources and still accomplish nothing. Reliability means detecting the absence of the intended result, not just checking whether a process is alive.

## How to build an AI workflow you can trust

Imagine using AI to assemble a daily sales report. If the report doesn't arrive, you shouldn't have to discover the failure by opening your inbox. The workflow should know what it owes you, when it is due and whether it was delivered. The same principles apply to customer requests, invoice processing, research and software delivery.

A practical reliability checklist

### Four things to design in from the start.

1. **Watch the outcome.** Have an independent check for missing or stale deliverables, not just a running process.

1. **Recognize repeated failure.** Stop repeating identical attempts without new evidence; diagnose the cause and choose a different approach.

1. **Contain the damage.** Isolate the blocked task so unrelated work can continue. Preserve conflicting information rather than silently discarding it.

1. **Prove recovery.** Verify that the overdue work actually resumed, avoid duplicate side effects and alert a person when safe recovery is not possible.

## One Minute AI: try this prompt

Give this to an AI assistant when designing any recurring workflow, even before you have automated it:

Help me design a reliable AI workflow for [my recurring task]. Define the actual deliverable, when it is due, and an independent way to check that it happened. Identify the most likely ways it could silently fail. Propose a way to detect repeated failure, recover safely without duplicating work, keep unrelated tasks moving, and alert me only when my help is necessary. Explain how we will verify that recovery actually worked. Clearly separate what is automated now from what still needs to be built.

Start with a low-risk recurring task. Deliberately interrupt a test run and see what happens. Does the system detect the missing result? Can it resume without creating duplicates? Does it accurately tell you what remains unresolved?

## What we're investigating next

The incident suggests a useful research question: can an AI organization notice its own stalled work, recover safely and prove that useful progress has resumed without waiting for someone to ask? We want to measure time to detection, time to verified recovery and whether unaffected projects keep moving.

**Evidence and limits:** The supplied diagnostic transcript records the last successful run, repeated service failures, the conflicting document and the coding agent's proposed reconciliation. It stops before the repair is completed. It does not establish automatic detection, autonomous recovery, the full scope of the outage or that all projects resumed. The checklist above is design guidance, not a claim that every safeguard is already implemented.

A five-minute failure drill
Choose a noncritical test copy of a recurring workflow. Write down the expected deliverable and due time. In that isolated copy, simulate one missing input or interrupted run. Check whether the system detects the missing deliverable, explains the failure and resumes without duplicating the result. Record what actually happened. Do not interrupt a live production process just to run this exercise.

Start with [one useful scheduled task](https://amplifylabsai.com/blog/scheduled-ai-tasks.html); for more management lessons, read [our autonomous engineering field notes](https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering.html).

[Get one useful AI tip each week →](https://amplifylabsai.com/newsletter.html)[Discuss a business workflow →](https://amplifylabsai.com/services.html#inquiry)

The takeaway

### Don't just automate the work. Automate checking the work.

Useful AI should reduce the need for human supervision, not create another system that someone has to babysit.

### Related research

[The AI Chief of Staff →](https://amplifylabsai.com/research/chief-of-staff.html)

[Autonomous Engineering & Orchestration →](https://amplifylabsai.com/research/orchestration.html)

[Seven lessons from managing an AI engineering team →](https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering.html)

[Scheduled AI tasks →](https://amplifylabsai.com/blog/scheduled-ai-tasks.html)
