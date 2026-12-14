<!-- discovery:md -->
---
title: "Local Models & Forensic Computing"
url: https://amplifylabsai.com/research/local-model-research.html
description: "Compare local and cloud models, measure routing quality and resource constraints, and explore authorized local forensic investigation."
---

[← All research](https://amplifylabsai.com/index.html#work)Agent systems / Project 14
Experimental evaluations · not a production claim

# Local Models & Forensic Computing

Researching when local intelligence is useful, and when frontier reasoning is worth the cost.

RESEARCH SCHEMATIC / 14CONCEPTUAL

The research question
Which tasks benefit from small private models, and which actually need the stronger reasoning of frontier systems?

## What we are building

We have experimented with local language models and inexpensive decision classifiers alongside hosted frontier models. The goal is to make task routing evidence-driven: choose the right reasoning capability, preserve privacy where possible, and measure the result rather than assuming local execution or a larger model is inherently better.

## Local image-generation experiments

Our creative research has included running Stable Diffusion and the DiffusionBee desktop application locally, exploring photorealism, stylized imagery, personalized portraits and iterative creative workflows. Across these experiments, our founder estimates that thousands of images were generated. The original output directories and generation metadata are still being inventoried; this is a reported scale of experimentation, not an audited count.

A particularly memorable experiment was a personalized Hulk portrait shared publicly at the time. We are recovering the original artwork and generation settings before attributing it to a specific model or likeness-training technique. [Explore the creative project history →](https://amplifylabsai.com/blog/building-with-ai-2023-2026.html#personal-art)

## Local language-model experimentation

We have also explored running language models on our own computers using Ollama, including models from the Qwen family. Our experiments investigate what smaller models can accomplish on available hardware and where stronger hosted models justify their cost. Potential benefits of local execution include reduced dependence on a remote provider, more control over data handling and the ability to run repeated experiments without a per-request cloud model charge. Hardware, electricity, storage, maintenance and model quality still matter.

Image generation and language-model inference present different evaluation problems: for visual work we care about composition, likeness consistency, resolution and the effort required to obtain a usable result; for reasoning and automation we care about accuracy, instruction-following, latency, memory use and independently verified task completion. Neither local execution nor a large number of generated outputs alone demonstrates a useful result.

## A useful negative result

December 2026 / Local routing experiment

### 36 of 36 — with or without the model

In the final small in-sample benchmark, both the local-classifier-assisted and deterministic rules-only routes scored 36/36. The measured peak memory of the local process tree was about 192 MB. This did not demonstrate an incremental benefit, and the advisory classifier remained disabled in live routing.

Our engineering experience also included cases where more capable frontier reasoning identified promising root causes after repeated lower-capability attempts. These are task-specific observations, not a general leaderboard. We favor simpler deterministic logic for suitable work and use stronger models when the evidence justifies it.

## Exploratory forensic computing

A separate operator-reported experiment involved modifying a local language model for authorized forensic computer investigation. The research question is whether on-device analysis can help organize diagnostic evidence, interpret artifacts and support troubleshooting without sending sensitive evidence to an external service.

We have not independently verified this model's precise modification method, benchmark performance or forensic accuracy. This is experimental work, not a certified digital-forensics tool. Investigations must be authorized, preserve original evidence, maintain provenance and be reviewed by a qualified human; model output is a hypothesis, not evidence of wrongdoing.

## What we are learning

Research should be willing to conclude that a smaller model adds no value on a particular task. Measure marginal usefulness, resource consumption and evidence quality before deployment.

## Where it goes next

Develop representative held-out task sets, compare against rules and frontier models, and evaluate authorized forensic-analysis workflows against known evidence with reproducible results.

[Discuss this research →](https://amplifylabsai.com/contact.html)[More projects](https://amplifylabsai.com/index.html#work)

Research brief

### Technical directions

- Local-versus-frontier model evaluation

- Stable Diffusion and DiffusionBee creative experimentation

- Ollama and Qwen language-model research

- Deterministic routing baselines

- Resource and privacy constraints

- Evidence-preserving diagnostic research

### Potential applications

Local creative production, private analysis, efficient model selection, authorized incident investigation and technical troubleshooting.

### Related research

[Autonomous engineering and orchestration →](https://amplifylabsai.com/research/orchestration.html)

[Cross-device computer use →](https://amplifylabsai.com/research/cross-device-computing.html)

### Research status

Thousands of image generations estimated by the founder; exact count and original model settings under review. Small classifier evaluation documented; live hint disabled. Modified forensic model is operator-reported and unbenchmarked here. No unrestricted access, forensic validity or production readiness claim.
