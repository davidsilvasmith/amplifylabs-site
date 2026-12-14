<!-- discovery:md -->
---
title: "Your AI is answering the wrong question. And you asked it."
url: https://amplifylabsai.com/blog/assess-mode-custom-instructions.html
description: "A reusable assess-mode instruction helps AI challenge assumptions, verify facts and improve decisions rather than simply answer the literal prompt."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Field notes / Applied AI / December 9, 2026

# Your AI is answering the wrong question. And you asked it.

What if the assistant's first job was to figure out what you actually need, rather than answer the question exactly as asked?

Amplify Labs AI · Experiment begun July 7, 2026

Ask an assistant which software to buy and it can produce a very convincing comparison table. The expensive mistake may have happened before the first row: maybe you don't need to buy software at all.

A helpful AI should sometimes challenge the assignment. Not because it knows your goals better than you do, but because it can help expose assumptions you haven't had time to examine.

Most people learn to get better answers from AI by improving individual prompts. In July 2026, we took a different approach: write a standing set of custom instructions for ChatGPT that encourages it to improve the question itself before solving the problem.

We call this **assess mode**. The starting instruction was to infer the real goal, challenge assumptions, compare alternatives, identify risks and give a clear recommendation instead of merely complying with the literal request. The original dated instruction document also calls for evidence checks, a structured prompt rewrite, multiple perspectives and concrete next steps.

## From answering questions to improving decisions

A person might ask, “Which software should I buy?” A literal answer could list products. A more useful response starts with the outcome: what work needs to improve, what is already in place, how much implementation effort is acceptable, and whether buying software is even necessary. It then compares the strongest options, including improving the existing workflow.

Illustrative example / Not a measured comparison

### Ask a better question before answering it.

**Original:** Which AI tool should my business use?

**Improved:** Identify a repetitive, costly workflow in this business; compare improving the existing process, introducing an AI assistant and automating selected steps. Verify relevant capabilities and costs. Recommend a small pilot with a measurable success criterion.

## Seven elements of a stronger request

Our instructions use an adapted framework called CRISPE+. It is a checklist for developing a better working prompt, not a requirement to make every reply longer.

- **Capacity:** Which relevant expertise should inform the answer?

- **Request:** What outcome or decision is needed?

- **Insight:** What context, constraints and assumptions matter?

- **Steps:** What process would produce a useful result?

- **Personality:** What tone and format fit the audience?

- **Evaluation:** How will we know the answer is good?

- **Plus:** What should be verified, quantified or challenged?

## What we ask the assistant to do differently

For consequential decisions, consider multiple relevant expert perspectives, compare alternative decision frameworks, identify downside risks, offer a contrarian view, and explain what would change the recommendation. For factual or time-sensitive tasks, prioritize current, reputable evidence rather than confident guesses. For routine questions, use the shortest path to a useful answer.

## Try a lightweight version

The original instructions are extensive. Here is a shorter, reusable adaptation for people who want to experiment without making every answer a formal report.

Reusable custom instruction
For meaningful requests, understand my actual goal rather than only my wording. Make reasonable assumptions and flag uncertainty. When current or specific information matters, verify it. Consider better alternatives, challenge important assumptions, and explain meaningful risks and trade-offs. For complex decisions, compare options and recommend a concrete next step. Keep simple answers simple. Be concise, and distinguish verified facts from estimates and suggestions.

## Why does AI invent things for some people and not others?

December 9, 2026 / Anecdotal field note
In a conversation today, someone told Amplify Labs AI founder Dave Silva Smith that ChatGPT Voice had recently described an email from his wife that did not exist. Dave, who uses AI extensively in daily life, could not recall a recent instance of that kind of fabrication in his own experience.

This is a contrast in reported experience, not a measured comparison. We have not independently reviewed the other person's session, established which model or settings were used, or audited Dave's responses for undetected errors.

One possible explanation is the environment around the model. Our approach combines standing instructions to verify specific information, connected sources, durable context, and a habit of asking for evidence. Different voice modes, access permissions, retrieval failures and task types may also contribute. More context alone does not guarantee accuracy: stale or incorrect memory can introduce new errors.

### Make verification the default, not an optional extra.

- **Retrieve before answering.** For an email, appointment, or business record, read the actual authorized source instead of reconstructing it from memory.

- **Make the evidence traceable.** For email, identify the sender, subject, date and original message link when available.

- **Make uncertainty acceptable.** If access fails or no matching record is found, say so. A search miss is not proof that a record never existed.

- **Verify important actions separately.** A claim that an email was sent or a task completed is not evidence that it happened.

Try this / Custom instructions
Do not invent emails, messages, appointments, personal facts, business records or completed actions. When a specific record matters, retrieve the original from an authorized connected source before answering. Give me enough information to check the source, including a link where available. If you cannot access or locate it, tell me what you could verify and what remains unknown. Distinguish facts from assumptions, and verify consequential actions before calling them complete.

Custom instructions are a useful starting point, not a guarantee. For business-critical workflows, enforce source retrieval and verification in the system itself, and require human review when the consequences of a wrong answer are material.

The takeaway: before buying a smarter model, consider whether your AI has the right information and a reliable way to check its answer.

## What the experiment does not prove

Custom instructions can express a preference for better decision support; they do not guarantee accurate reasoning, fresh information, consistent tool use or completed work. A simulated expert panel is not independent expert consultation. Repeated prompt rewriting can add noise, and too many standing requirements can make a simple question unnecessarily laborious. We have not conducted a controlled benchmark comparing these instructions with the default experience.

Our next research direction is to compare default, lightweight and comprehensive instruction sets on a fixed collection of real tasks, rating accuracy, decision usefulness, unnecessary questions, response length and verification. The aim is better outcomes, not more elaborate answers.

## Beyond better answers: iterative quality engineering

Assessment-oriented prompting improves the starting question. A quality loop goes further: it evaluates actual artifacts, retains the strongest version and performs evidence-led revisions. [Explore the summer 2026 quality-loop experiments and reusable prompt.](https://amplifylabsai.com/blog/iterative-ai-quality-engineering.html)

## From a prompt to a system

The experiment connects directly to our later work on persistent agent memory, autonomous software engineering and outcome verification. Standing instructions describe how an assistant should work. A reliable operational system also needs durable task state, authorized tools, testing and evidence that the work actually happened.

The principle: teach AI what a good decision looks like, then test whether it actually helps you make one.

## Run your own side-by-side test

Take a real decision you haven't made yet. Ask your ordinary assistant for an answer, then repeat the same request with the lightweight instruction above in a fresh conversation. Compare whether each response identified the actual goal, found a better alternative, checked consequential facts and gave a useful next step. Count unnecessary complexity too. These are evaluation criteria, not a promise that the instruction always wins.

[Get one useful AI technique each week with One Minute AI →](https://amplifylabsai.com/newsletter.html)

[Explore the AI Chief of Staff →](https://amplifylabsai.com/research/chief-of-staff.html)[Our project history](https://amplifylabsai.com/blog/building-with-ai-2023-2026.html)

Experiment brief

### Started

July 7, 2026, according to our dated instruction archive.

### Research question

Can persistent instructions improve decision support and reduce the need to restate preferences?

### Evidence status

Dated working instructions and practical usage; no controlled comparative outcome study.

### Related field notes

[Managing an autonomous AI engineering team →](https://amplifylabsai.com/blog/lessons-from-autonomous-ai-engineering.html)

[Autonomous engineering and orchestration →](https://amplifylabsai.com/research/orchestration.html)
