<!-- discovery:md -->
---
title: "Proactive Meeting Intelligence"
url: https://amplifylabsai.com/research/meeting-intelligence.html
description: "Calendar-aware preparation and asynchronous Muse research, with source-labeled observations feeding a private relationship memory."
---

[← All research](https://amplifylabsai.com/index.html#work)Relationship systems / Project 13
Implemented research workflow

# Proactive Meeting Intelligence

Know who you are about to meet, before the meeting starts.

RESEARCH SCHEMATIC / 13CONCEPTUAL

The research question
Can an AI assistant prepare useful, timely context about upcoming meetings without requiring the user to remember to ask?

## What we are building

We built a people-and-plans workflow that looks ahead at upcoming calendar events, combines them with recent interactions and existing relationship records, and prepares concise meeting briefs. The local preparation runs independently of external research, so a delayed response does not prevent the useful information already available from reaching the user.

A separate Muse integration requests scoped research about upcoming contacts and rotating relationship records. It sends keyed batches, collects responses asynchronously, recovers late results and ingests source-labeled observations for later review. The code distinguishes a check timestamp from a substantive new fact and suppresses duplicate observations.

## Early experiments with ambient memory

In May 2023, our founder began evaluating Rewind, a third-party Mac application for recalling screen activity and recorded conversations. By June, he was experimenting with using meeting transcripts and audio to identify questions, decisions and action items with GPT-4, and providing product feedback about portable exports. In July, he was invited to preview Rewind's early iPhone software. The experience included using captured context to prepare personal introductions and meeting summaries.

Rewind later became Limitless. Our founder preordered its wearable pendant in October 2023 and received a shipping confirmation in February 2025 as part of its early hardware rollout. These were evaluations of third-party products, not hardware or software developed by Amplify Labs AI.

One practical lesson from the 2023 experiments was that continuously capturing everything can consume substantial storage without making all of that information equally valuable. Selective retention, searchable source excerpts, portable records and explicit consent for recording conversations are more important than accumulating a large archive. This helped shape the direction of our later [portable AI memory](https://amplifylabsai.com/blog/portable-ai-memory.html) and meeting intelligence research. Recordings and transcripts should be captured only with appropriate notice, authorization and consent, kept private, and retained only as long as necessary.

## From research to reusable knowledge

Instead of treating each meeting brief as disposable, the workflow can retain relevant dated observations and use them in future preparation. It excludes ambiguous identities and inappropriate categories of people, keeps unverified external research labeled, and avoids treating a model's response as independently established fact.

The repository contains the brief generator, research collection and enrichment logic. Earlier complete enrichment batches are documented in the code; current external-service availability, overall factual accuracy and production-level reliability have not been independently established for this page.

## What we are learning

Proactive intelligence should be useful before all the research is finished, and should improve future preparation without silently turning uncertain observations into facts.

## Where it goes next

Measure preparation usefulness, timeliness, identity accuracy and source quality; improve late-result reconciliation and user correction handling.

[Discuss this research →](https://amplifylabsai.com/contact.html)[More projects](https://amplifylabsai.com/index.html#work)

Research brief

### Technical directions

- Calendar-driven preparation

- Muse research and asynchronous collection

- Dated, source-labeled relationship enrichment

- Identity and privacy controls

### Potential applications

Meeting preparation, account management, relationship continuity and professional research, subject to authorization and source permissions.

### Related research

[Relationship intelligence →](https://amplifylabsai.com/research/relationship-intelligence.html)

[The AI Chief of Staff →](https://amplifylabsai.com/research/chief-of-staff.html)

### Research status

Implemented research workflow; external research coverage and accuracy vary. No private calendar entries, profiles or social content are published.
