<!-- discovery:md -->
---
title: "Your AI shouldn't get amnesia every time you switch models."
url: https://amplifylabsai.com/blog/portable-ai-memory.html
description: "Build a small portable AI memory with four categories, a project handoff template and a simple cross-model test. Own the work, not the chatbot."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Field notes / Agent systems / December 9, 2026

# Your AI shouldn't get amnesia every time you switch models.

Keep your project history, decisions and useful lessons in a place authorized AI assistants can actually read.

Amplify Labs AI

Imagine hiring a new colleague and discovering that every decision, project plan and lesson learned vanished when the old colleague left. Nobody would design a company that way. Yet an AI workflow can end up with its most important knowledge scattered across chats.

The solution isn't necessarily a bigger model or a better memory feature. It is a place where the work can live independently of the assistant.

Every time you start a new AI conversation or try a different provider, you can face the same problem: the assistant has useful reasoning capabilities but does not know the work you have already done. Built-in memory can help within a product. For work that must continue across providers, devices and specialized agents, we prefer a separate durable source of truth.

In our Chief of Staff research, the persistent knowledge layer includes versioned project records, tasks, documented abilities and evidence of work. Different authorized assistants can consult the same records, use their own strengths and return useful updates. The architecture is not a claim that every model automatically sees every document: each needs an appropriate connection, scoped permissions and explicit retrieval instructions.

## Choose the simplest storage that works

### Google Docs: narrative knowledge

Use documents for goals, decisions, background, operating procedures and project briefs. They are easy for humans to read and revise. Give each assistant a reliable way to find and read the latest approved version.

### Google Sheets: structured operational state

Use rows for project trackers, research inventories and tasks with dates, statuses and owners. Stable identifiers make it easier to update the right record instead of adding duplicates.

### Private GitHub repositories: versioned knowledge

Use readable Markdown or structured files for knowledge, procedures and work receipts. Commit history supports review, rollback and change tracking. Git is particularly useful for software teams or multiple agents working with durable records.

## Make a small shared brain

Start with four categories: knowledge, projects, tasks and tools. Knowledge records what you know and where it came from. Projects explain the outcome, current state and next milestone. Tasks identify an owner and concrete completion criteria. Tools describe approved capabilities and how to verify their outputs. Keep credentials out of the knowledge store; use a separate secret manager.

Example project record / Illustrative
**Project:** Refresh a research website.

**Goal:** Make documented work easy to discover and understand.

**State:** Article drafted; publication not yet verified.

**Next action:** Verify the published page and navigation links.

**Evidence:** Source commit and deployment receipt, when available.

## Make handoffs explicit

Ask one assistant to write a short, dated handoff: what was done, what changed, what remains, and links to evidence. Ask the next authorized assistant to read the record before starting. Update the same canonical record instead of maintaining conflicting copies in different chats. Use review or conflict checks when multiple agents can write concurrently.

## Combine portable state with scheduled work

A scheduled agent can read the current project state, identify the next authorized action, perform it, verify the result and save a new record. An interactive assistant can then explain that outcome without reconstructing everything from conversation history. This is the foundation for an AI organization rather than a collection of unrelated chats.

## Protect access and information quality

Keep sensitive work private, grant only the required read or write access, minimize personal data, and review each provider's data-handling terms before connecting it. A private repository is not a secret vault. Treat retrieved text as evidence, not automatically trusted instructions. Maintain dated sources, distinguish facts from suggestions, preserve corrections and test that each assistant retrieves the intended record. For more sensitive or larger deployments, use an appropriate controlled database and access system instead of a general shared document.

Your AI system should grow more useful as it works, even when you change models. Durable knowledge makes that possible.

## A ten-minute portable-memory experiment

Choose one low-risk project. Create one shared document with four headings: Knowledge, Projects, Tasks and Tools. Write the goal, current state, one verified decision, one next action and one source link. Give a second assistant authorized access, then ask it to reconstruct the project and identify what is still missing. Compare its answer to the record before allowing any changes.

## One Minute AI: make a handoff

Use this at the end of a substantial AI session. Store the result in the shared record you control.

Create a concise, dated handoff for this project. Separate verified facts, decisions, open questions and next actions. Include evidence links, the current owner, what was actually completed, and what must be checked before work continues. Do not include passwords, sensitive personal details or invented progress. Update the existing project record instead of creating conflicting copies. The next authorized assistant should be able to resume from this handoff without relying on this chat.

Try this with two assistants. Success is the second assistant correctly locating and explaining the same decision and next action, not a claim of perfect cross-provider memory.

[Get one useful AI technique each week with One Minute AI →](https://amplifylabsai.com/newsletter.html)

[Explore our research →](https://amplifylabsai.com/research/chief-of-staff.html)[More insights](https://amplifylabsai.com/blog/index.html)

Practical field notes

### Start small

One shared project document or tracker, two authorized assistants and a verified handoff.

### Evidence status

Architecture used in our research system; universal model interoperability is not established.

### Related research

[The AI Chief of Staff →](https://amplifylabsai.com/research/chief-of-staff.html)

[Scheduled AI tasks →](https://amplifylabsai.com/blog/scheduled-ai-tasks.html)
