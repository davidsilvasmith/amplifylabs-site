<!-- discovery:md -->
---
title: "Cross-Device Computer Use"
url: https://amplifylabsai.com/research/cross-device-computing.html
description: "Route work across Linux, Macs, browser interfaces and documents, with authorized access and evidence of the actual outcome."
---

[← All research](https://amplifylabsai.com/index.html#work)Agent systems / Project 11
Verified capabilities · integration research

# Cross-Device Computer Use

Let AI work with the computers and applications people already use.

RESEARCH SCHEMATIC / 11CONCEPTUAL

The research question
Can an AI organization use the right existing computer, application or interface for a job instead of requiring a new integration for everything?

## What we are building

We are researching an execution layer that routes a task to the environment where it can actually be completed. When a dependable application interface exists, use it. When an operation is only available through a graphical interface, an authorized agent can inspect the actual application state, operate the relevant controls and verify the result.

Our experiments include Linux-to-Mac remote execution, macOS accessibility-based graphical control, authenticated browser workflows, and preparation of document and form drafts. Different machines can contribute different capabilities without the human repeatedly copying instructions and results between them.

## What we have tested

Independent local checks verified remote Mac access, Finder menu control and inspection of its Quick Look accessibility hierarchy. A later bounded document workflow prepared ten output pages, checked their structure, rendered them with two independent engines, and read back an unsent email draft with four attachments. In other experiments, genuine authentication or consent requirements remained human-only gates.

We have also built recovery and routing infrastructure to preserve partial work, classify failures, select available model/provider lanes and continue the same task after ordinary interruptions. Verification of individual routes and installed releases does not establish that every arbitrary unattended task will recover successfully.

## Remote AI technician

We have tested a practical technician-style workflow: diagnose a reported computer problem remotely, distinguish symptoms from causes, make a narrowly authorized repair, and verify the result rather than just giving the user a list of instructions.

November–December 2026 / Mac troubleshooting

### From diagnosis to verified repair

One Mac image-preview investigation identified cloud-only image placeholders, recovered local copies and verified 15 successful image decodes and preview thumbnails. A subsequent graphical-control check corrected a Finder presentation setting and verified a working preview. In a separate authorized storage-cleanup experiment, the owner reported about 57 GiB recovered and confirmed selected services were still running. The latter was not a comprehensive functional test of every installed application.

These experiments motivate a remote technician that can work across Linux and macOS, but only within the owner's authorization. A repair must respect the intended system, avoid unrelated changes, preserve recoverable data when required, and stop for genuine access or consent requirements. [Local models and forensic computing →](https://amplifylabsai.com/research/local-model-research.html)

## What we are learning

A successful connection is not proof of access, and a successful click is not proof of completion. Observe the target, use the least disruptive authorized interface, and verify the final state.

## Where it goes next

Measure actual cross-device completion rates, authorization correctness and recovery behavior; prefer reusable interfaces and restrict graphical automation to tasks where it adds value.

[Discuss this research →](https://amplifylabsai.com/contact.html)[More projects](https://amplifylabsai.com/index.html#work)

Research brief

### Technical directions

- Task routing by device and capability

- Remote execution and accessibility-based control

- Browser and document workflows

- State verification, recovery and authorization

### Potential applications

Business operations, research, document preparation and workflow automation across applications that were not designed to cooperate.

### Related research

[Autonomous engineering and orchestration →](https://amplifylabsai.com/research/orchestration.html)

[The AI Chief of Staff →](https://amplifylabsai.com/research/chief-of-staff.html)

### Research status

Specific computer-use and document workflows verified. Device availability, application permissions and provider security gates vary; no unrestricted computer-control or reliability claim.
