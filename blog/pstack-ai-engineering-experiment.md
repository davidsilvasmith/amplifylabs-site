<!-- discovery:md -->
---
title: "More AI isn't always better AI: we tested Pstack."
url: https://amplifylabsai.com/blog/pstack-ai-engineering-experiment.html
description: "Two AI coding experiments, the same correct fixes, up to 3.45 times the tokens. Learn when to add engineering rigor and try a practical evidence-first prompt."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Field notes / AI engineering / December 10, 2026

# More AI isn't always better AI: we tested Pstack.

Two small bugs. Four successful fixes. Up to 3.45 times the tokens for the more elaborate workflow. The surprise wasn't that rigor costs something. It was how easy that cost is to miss.

By David Silva Smith · Amplify Labs AI

Imagine hiring two engineers to fix the same broken light switch. Both fix it. One also organizes a design review, documents the investigation and checks the surrounding electrical system. Depending on the problem, that's either excellent engineering or a very expensive light switch.

AI is starting to face the same management problem. The newest tools can give a coding agent detailed playbooks, specialist reviewers and elaborate verification procedures. That's exciting. But when does adding more process actually improve the result?

At Amplify Labs, we run an experimental [AI Chief of Staff](https://amplifylabsai.com/research/chief-of-staff.html) that coordinates work across different models. On December 7–8, 2026, we tried a promising engineering toolkit called Pstack. Instead of assuming it would make our AI better, we ran a small experiment.

## What is Pstack?

Created by Lauren Tan, [Pstack](https://github.com/cursor/plugins/blob/main/pstack/README.md) is an open-source collection of engineering skills and playbooks originally designed for Cursor. Its main mode guides coding agents through structured work: investigating a defect, choosing a method, verifying changes and applying deeper review where appropriate.

We like the premise. Generating more code isn't the same as engineering better software. We wanted to see whether those practices could make our own multi-model research system more effective.

We installed the official Claude Code plugin and built a small portable adapter to make selected Pstack instructions accessible to other agents without changing our default routing. Six environments successfully read a Pstack skill: Claude Code, Codex, OpenCode, Kiro, Grok and Gemini. This established access, not equivalent native plugin behavior or improved performance. Cursor's native route could not be tested because its usage allowance had been reached.

## We ran the same tests with and without it

We used the same coding model in separate disposable copies, with one ordinary run and one Pstack-assisted run per task. The first defect came from a small camera-data utility used in our mobile operating-system research. The second was a synthetic image-motion problem inspired by our creative engineering work. Both defects were deliberately introduced so we could check whether the fixes actually worked.

Measured December 8, 2026: the same model and two deliberately injected defects. The elapsed-time bars share one scale; the token bars share another. Tokens are units of text processed by a model, not a dollar-cost measurement.

The actual experiment results
| Task | Ordinary | Pstack-assisted | Camera utility | 46 s · 60k tokens

Passed | 125 s · 81k tokens

Passed | Synthetic motion | 63 s · 20k tokens

Passed | 178 s · 69k tokens

Passed |
The ordinary agent fixed the camera utility in 46 seconds. Pstack produced the same one-line fix in 125 seconds. On the synthetic motion task, both approaches fixed the defect; the Pstack-assisted run also produced a more explicit test demonstrating that both faults mattered. It used 69,000 tokens instead of 20,000 and took 178 seconds instead of 63. A delegated agent ran out of credits after the fix had passed.

On these tasks, the assisted workflow used approximately 1.35–3.45 times as many tokens and 2.72–2.83 times as much elapsed time. The tests did not establish an improvement in correctness. The more elaborate run provided additional diagnostic evidence on the second task, which could matter in a harder case.

**AI has apparently discovered meetings.** That doesn't mean meetings are bad. It means we should ask whether this particular meeting is worth having.

## So should you use Pstack?

These are two easy, injected defects with one trial per approach, using one model. The runs were concurrent, so shared machine load could affect elapsed times. Token counts came from the coding agent's reported usage. We didn't test a genuinely difficult multi-step defect, production reliability, or whether the workflow prevents costly regressions over time. The synthetic image test says nothing about actual film quality. We tested our portable adaptation, not Pstack's full native Cursor experience. This isn't a verdict against Pstack.

Our decision was to keep it available but optional. A complex failure, risky architectural change or a bug that keeps coming back is a good reason to invest in deeper investigation. An obvious fix with a reliable test is a good reason to get on with it. That's how we would manage a human engineering team, too.

## What this means for your business

Even if you've never written a line of code, you can use the same principle. Suppose AI is categorizing invoices, summarizing customer feedback or preparing a weekly report. Start with the simplest process that consistently delivers the right result. Try a more structured approach on the same representative inputs. Measure accuracy, elapsed time, manual rework and operating cost. Pay for additional sophistication when it reduces a real failure or creates measurable value.

The important metric isn't how many agents you have, how long they reason, or how impressive their workflow looks. It's the total cost of a result you can trust, including the cost of mistakes.

## One Minute AI: try this prompt

We adopted a lighter evidence-first protocol for meaningful engineering uncertainty. Try this version in whatever AI assistant you already use. It isn't Pstack itself, and it doesn't require installing anything.

Before tackling this problem, define a result I can verify. If the solution is uncertain, identify three genuinely different explanations or approaches. Rank them using the evidence we have, and say what would change your mind. Choose and perform the cheapest safe check that could prove the leading idea wrong. Update your approach based on what you learn, then do the work and verify the actual result. If the task is straightforward, skip the ceremony and use the proven method.

Try it on a recurring problem where your first explanation has been wrong before. For a fair comparison, define success first, run a normal prompt and this one on the same inputs, then verify the outputs yourself. If the assistant can't run a check directly, ask it to specify the check and distinguish a proposed result from an observed one.

## What we're testing next

We want to compare ordinary execution, the lighter evidence-first protocol and full structured engineering on harder problems, repeated across tasks. We'll track time, tokens, independently verified outcomes and follow-up defects. A tool that costs more on a simple task could easily pay for itself on a difficult one. That's precisely why we want evidence before making it the default.

**Research source:** Amplify Labs AI internal engineering trials, December 7–8, 2026; reported measurements from the disposable test runs. [Pstack source evaluated (pinned revision)](https://github.com/cursor/plugins/tree/fed69df5f88e94d4915417e88d6f7c37759625b6/pstack). These are internal experiments, not customer results or a commercial performance guarantee.

[Get one useful AI tip each week →](https://amplifylabsai.com/newsletter.html)[Bring us an expensive business problem →](https://amplifylabsai.com/services.html#inquiry)

The takeaway

### Measure outcomes, not AI activity.

More sophisticated methods are worth using when their added value exceeds their cost. Start simple; escalate when evidence warrants it.

### Explore the research

[Autonomous Engineering & Orchestration →](https://amplifylabsai.com/research/orchestration.html)

[The AI Chief of Staff →](https://amplifylabsai.com/research/chief-of-staff.html)

[How to build an AI quality loop →](https://amplifylabsai.com/blog/iterative-ai-quality-engineering.html)

[When your AI team stops working, who notices? →](https://amplifylabsai.com/blog/who-manages-the-ai-manager.html)
