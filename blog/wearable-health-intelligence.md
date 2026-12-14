<!-- discovery:md -->
---
title: "What if you could have a conversation with your fitness tracker?"
url: https://amplifylabsai.com/blog/wearable-health-intelligence.html
description: "How a three-day 2023 wearable-data prototype explored natural-language health context, and a privacy-conscious way to ask better questions about your own trends."
---

[← All insights](https://amplifylabsai.com/blog/index.html)Field notes / Health intelligence / December 9, 2026

# What if you could have a conversation with your fitness tracker?

We explored the idea with Michigan State University students in 2023. Getting data into a conversation was only the beginning.

Amplify Labs AI · Research since April 2023

A fitness tracker can tell you how long you slept. Then you can open the app, look at the charts and try to work out what changed. What if you could just ask a question about your own trends instead?

That was the research idea behind a three-day prototype in April 2023: connect wearable information to an AI conversation. The early application had working sign-in and unresolved response problems. It was a prototype, not a medical product.
 April 2023 / Prototype

## A weekend experiment with GPT-4 and Oura

Wearables collect large volumes of information. In April 2023, David Silva Smith collaborated with Michigan State University students Riley Cook and Logan Morof on a proof of concept for making that information easier to explore through natural-language questions. The idea was to connect Oura Ring data to a conversational AI application instead of repeatedly exporting and uploading data by hand.

The students developed the prototype over a weekend. Contemporary correspondence documents a working sign-in and initial application, alongside unresolved response errors and conversation-state issues. The project explored data summarization and making relevant wearable information available to the assistant. It was a promising early prototype, not a validated clinical product.

Original demonstration and follow-up

### From idea to prototype in three days

[Original demo video (archived link; playback not reconfirmed)](https://youtu.be/7UAon1eA61o)

[Expert Connexions follow-up: revisit the prototype and explore Oura's later AI Advisor](https://www.linkedin.com/posts/expert-connexions_ouraring-ai-sleeptech-activity-7240040415779778562-yzLf). The follow-up publicly credits the two student developers and describes the original three-day build.

## From manual questions to daily health context

The later Chief of Staff research extends the idea beyond a single application. Instead of making the user repeatedly ask for a report, a scheduled workflow can gather authorized wellness data, summarize trends, identify missing or stale inputs and provide a concise daily brief.

Our founder recalls building a remote Oura integration on DigitalOcean using the Model Context Protocol, a standard for connecting AI assistants to external tools and data. A later independently controlled Linux-based integration was also developed, with synthetic-data tests reported as passing while account authorization and real-data import remained separate gates. The historical remote deployment and current end-to-end daily reporting are still being verified.

## A portable, privacy-conscious architecture

1. Retrieve authorized wearable observations through an authenticated service.

1. Preserve timestamps, source provenance and units. Summarize data only as needed.

1. Keep raw health records and secrets in appropriately protected storage, separate from ordinary project notes.

1. Expose narrowly scoped, preferably read-only tools to authorized assistants.

1. Schedule useful summaries and record whether each run actually retrieved fresh data.

## What we are learning

Access to a data source is not the same as an accurate interpretation. A wearable's measurements are imperfect, and an AI's explanation is not a medical diagnosis. The practical objective is to help people understand trends and prepare informed questions for qualified clinicians, not to replace professional care. No individual measurements or private health records are published here.

The enduring research question is how to turn passively collected information into timely, understandable context without sacrificing privacy or overstating what the data can tell us.

A conceptual workflow, not a clinical system

1. **Read:** obtain only the authorized data and dates needed for the question.

1. **Compare:** summarize trends, units and missing readings without inventing values.

1. **Discuss:** identify questions worth investigating, not diagnoses.

## One Minute AI: ask a better wearable-data question

Use only data you're comfortable sharing with the assistant; remove unnecessary identifiers. A summary of your own measurements can be enough.

Here are the dated wearable trends I chose to share. Summarize what changed compared with my usual range. Distinguish observed measurements from possible explanations, flag missing readings and do not infer a diagnosis or invent values. Suggest a small set of questions I could discuss with a qualified clinician. Explain which additional information would be needed before drawing any stronger conclusion.

Wearables can miss or mismeasure events. This exercise is for organizing observations and preparing questions, not replacing medical advice.

[Get one useful AI technique each week with One Minute AI →](https://amplifylabsai.com/newsletter.html)

[Explore the Chief of Staff →](https://amplifylabsai.com/research/chief-of-staff.html)[Scheduled AI tasks](https://amplifylabsai.com/blog/scheduled-ai-tasks.html)

Research history

### 2023

Oura and GPT-4 proof of concept; student collaboration and public demonstration.

### Later work

Remote and local data integrations, portable tool access and scheduled summaries.

### Evidence status

Original prototype corroborated by public follow-up and correspondence. Open-source license, remote deployment and ongoing real-data reporting not yet independently verified.

### Related reading

[Portable AI memory →](https://amplifylabsai.com/blog/portable-ai-memory.html)
