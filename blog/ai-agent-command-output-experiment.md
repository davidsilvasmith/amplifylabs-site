<!-- discovery:md -->
---
title: "Why am I paying AI to read thousands of lines of compiler output?"
url: https://amplifylabsai.com/blog/ai-agent-command-output-experiment.html
description: "EXPERIMENT IN PROGRESS: Testing a deterministic output filter between noisy engineering commands and AI agents. Early controlled byte measurements only—token, cost, and SSD savings remain unmeasured."
---

[← The Autonomous Organization](https://amplifylabsai.com/blog/index.html#autonomous-organization) Field Notes / Experiment in progress · December 14, 2026
Experiment in progress

# Why am I paying AI to read thousands of lines of compiler output?

**Status:** Active engineering experiment. We measured terminal output bytes on two controlled workloads—not yet real-run tokens, runtime, cost, or SSD-write savings.

By David Silva Smith · Amplify Labs AI · AI-assisted writing · December 14, 2026

I use AI agents to do real engineering work, including building and testing Linux software for [OmaMobile](https://amplifylabsai.com/research/mobile-computing.html). A kernel compilation can produce an extraordinary amount of terminal output. Most of it is evidence that something routine happened successfully.

The agent usually needs to know four things: whether the build worked, where it failed, which warnings matter and what to investigate next. Why make an expensive reasoning model read all the rest?

This experiment started with a different concern: my computer's solid-state drive. Developers had reported excessive disk writes in Google's Antigravity coding agent. Rather than assume the same problem was happening on my machine, I checked my Linux workstation.

The drive reported only 3% of its estimated endurance consumed and healthy self-monitoring status, but it recorded 18.112 GB of host writes over 3,517 seconds (roughly 59 minutes)—about 5.15 MB/s across the entire drive. A short process-level sample showed Antigravity processes contributing roughly 1.1 MB/s of recent writes; I did not establish that Antigravity caused all device writes or reproduce the severe every-second background-log rewrite described by other developers. The [December 14 developer forum report](https://discuss.ai.google.dev/t/bug-severe-ssd-write-amplification-background-task-logs-task-log-truncated-via-o-trunc-and-rewritten-in-full-every-second-agy-1-5-30-language-server-2-40-0/213749) describes its author's separate Linux observations, not our replication or a confirmed vendor fix.

Checking the disk got me thinking beyond storage.

## What if we make the computer do the boring part?

A compiler is already very good at compiling code. A test runner already knows how many tests passed. Ordinary software can count lines, classify known diagnostic patterns, retain errors from the beginning of a long run, strip noisy progress-bar redraws and cap output by bytes. None of that requires a frontier AI model.

Our experiment puts a small deterministic procedural filter between high-volume commands and the AI agent. Commands still execute normally. A private, size-limited rotating log retains diagnostic history while the agent receives compact facts: the real exit status, concise pattern-matched counts or parsed test totals, early errors and warnings, a deduplicated bounded tail, suppressed byte count and a reference for targeted follow-up.

Just as important are the guardrails. When a tool emits structured machine-readable output that a task needs, preserve that instead of forcing every command into one template. Do not wrap interactive, credential, or device-lock workflows. Never mask a nonzero exit code or assume a truncated log contains everything.

### How the procedural output filter works (conceptual diagram)

1.  01 · Command Build, test, or transfer Runs normally; can emit thousands of routine lines

1. →↓

1.  02 · Procedural filter Deterministic summary Preserves exit code, counts, early errors, and a byte-capped tail

1. →↓

1.  03 · Model context Compact facts to AI Key diagnostics and reference ID without flooding context

Parallel branch ↳

 **Bounded private diagnostic log** Size-limited rotating history; targeted read only when needed

Conceptual architecture illustration, not a live dashboard. The wrapper acts only on commands routed through it and does not alter vendor-internal logging or conversation storage.

## Two small tests, not a victory lap

On December 14, 2026, our internal engineering agent tested the same command workloads with and without the procedural output filter:

- **Controlled GCC compiler fixture:** a deliberately generated test file producing 3,000 compiler warnings and 1 error (not a real kernel build). Terminal output sent to the caller dropped from **752,077 bytes** to **3,633 bytes** (0.5% retained, 99.5% reduced). Exit status `1` was preserved, and the filter's pattern-matched counts matched the fixture's 1 error and 3,000 warnings.

- **Verbose Python unittest run:** an internal test suite run (113 unit tests). Output dropped from **18,446 bytes** to **5,296 bytes** (28.7% retained, 71.3% reduced), while keeping the parsed test summary intact.

Across the helper, prototype hook and bootstrap source checks, 63 unit tests passed (including 38 filter-specific cases covering early failures followed by 200,000 repeated lines, a 3 MB single line, carriage-return progress updates, signal preservation, secret redaction, disk-full rotation failures and bounded reads).

### Controlled workload measurements: normalized output retained

 Compiler fixture (GCC) Scale: 0–752,077 B

Raw output 100.0% · 752,077 B

Filtered output 0.5% · 3,633 B

Deliberate 3,000 warnings + 1 error fixture (not a kernel build). Exit 1 preserved.

 Automated test run Scale: 0–18,446 B

Raw output 100.0% · 18,446 B

Filtered output 28.7% · 5,296 B

Verbose Python unittest run (113 tests). Parsed summary preserved.

 December 14, 2026 controlled workload measurements (same command, raw vs. filtered)
 | Controlled workload | Raw output | Filtered output | Retained / reduced | What it does not prove | Compiler fixture (3,000 warnings, 1 error) | 752,077 bytes | 3,633 bytes (exit 1 preserved) | 0.5% retained (99.5% reduced) | Synthetic fixture, not a real kernel build; not tokens, runtime, or cost savings | Verbose Python unittest run (113 tests) | 18,446 bytes | 5,296 bytes (summary intact) | 28.7% retained (71.3% reduced) | Single small test suite; not a representative autonomous campaign benchmark |
Each panel normalizes a workload to 100% of its own raw byte count (separate scales: 752,077 B vs. 18,446 B; the 0.48% compiler bar is drawn at minimum visible stroke width). Byte counts are not model tokens, dollar costs, speedups, or SSD write reductions.

**Important boundary:** Source-tested profiles are not universal automatic enforcement. Broad deployment, automatic integration into our kernel build workflow and savings on live multi-session agent runs have not been verified as of this writing. A command wrapper only filters commands routed through it—it does not repair a vendor's internal conversation database or background logging implementation.

## The bigger opportunity

This fits directly into a broader lesson from operating multi-agent workflows: [the new software engineer engineers the system that writes the software](https://amplifylabsai.com/blog/engineering-the-ai-engineering-system.html). A build command should return its outcome and important diagnostics. A test suite should provide pass/fail counts and actionable failures. A file transfer should report meaningful progress. A long-running service check should surface changes that deserve attention.

The next phase of this experiment is comparing comparable real engineering runs with and without bounded output filtering:

- Input and output tokens where observable

- Wall-clock completion time and retry frequency

- Correctness and how often agents need targeted reads of the retained log

- Memory usage, actual disk-write rates and cost where measurable

A useful result requires preserving engineering quality. Less text is not a win if an AI misses an early warning and ships broken software. Some difficult debugging tasks will still require reading deeper slices of the retained log on demand.

## Try this with your AI coding agent

You do not need our internal software to test the idea. Add a clear instruction like this to your agent prompt or project rules, then test the same safe command with and without filtering to verify it keeps what matters:

Before running a verbose build, test, transfer, or log-follow command, use deterministic output filtering where safe. Preserve the real command exit status, report pass/fail counts when reliably available, retain meaningful errors and warnings including early failures, and return a small byte-bounded diagnostic tail. Keep a private size-limited log with a reference for targeted follow-up. Do not hide failures, discard required machine-readable output, change interactive commands, or claim success when output is incomplete. Measure raw versus filtered output on the same safe workload, and check that the result is equally useful.

To check whether it helps in your own workflow, pick a noisy test or compiler run that reliably produces hundreds of lines. Inspect the filtered summary alongside the full log once to verify early warnings, error line numbers and exit codes survive intact.

## Experiment in progress: what we still do not know

**This remains an experiment in progress.** I do not know yet how much procedural output filtering saves in real model tokens, disk wear, dollar cost, or engineering time across an actual multi-hour coding campaign. Measuring those live runs—and verifying that diagnostic accuracy stays just as high—is the next step.

AI can reason about the interesting problems. The goal is to let ordinary software handle the predictable ones.

## Follow the experiment as results come in

Subscribe to **One Minute AI** for practical experiments, measured lessons and techniques you can use right away—or explore our broader engineering orchestration research.

 [Subscribe to One Minute AI →](https://amplifylabsai.com/newsletter.html) [Explore engineering orchestration research →](https://amplifylabsai.com/research/orchestration.html)

**Research status & disclosure:** Experiment in progress. AI-assisted writing based on David Silva Smith's documented December 14, 2026 workstation disk-write audit and measured internal command-filter tests. Byte-reduction tests are from two controlled workloads, not a representative autonomous campaign benchmark or a claim of lower token bills, faster runtime, or reduced SSD wear in production. The linked [Google AI developer forum thread](https://discuss.ai.google.dev/t/bug-severe-ssd-write-amplification-background-task-logs-task-log-truncated-via-o-trunc-and-rewritten-in-full-every-second-agy-1-5-30-language-server-2-40-0/213749) reflects its author's separate Linux report, not our replication or a confirmed vendor fix.

 Experiment in progress

### Let ordinary software handle the noisy output.

Early controlled byte tests: 99.5% fewer bytes on a compiler fixture, 71.3% fewer on a unit-test suite. Real campaign token and disk-wear measurements pending.

### In this field note

1. Make the computer do the boring part

1. Two small controlled tests

1. What we are testing next

1. Copyable agent prompt

1. Experiment status & unknowns

### Related research

- [The new software engineer engineers the system that writes the software. →](https://amplifylabsai.com/blog/engineering-the-ai-engineering-system.html)

- [More AI isn't always better AI: we tested Pstack.](https://amplifylabsai.com/blog/pstack-ai-engineering-experiment.html)

- [Autonomous Engineering & Orchestration →](https://amplifylabsai.com/research/orchestration.html)

- [The Autonomous Organization series →](https://amplifylabsai.com/blog/index.html#autonomous-organization)
