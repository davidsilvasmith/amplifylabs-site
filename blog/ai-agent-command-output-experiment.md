<!-- discovery:md -->
---
title: "Google Antigravity High Usage: Why Am I Paying AI to Read Thousands of Lines of Compiler Output?"
url: https://amplifylabsai.com/blog/ai-agent-command-output-experiment.html
description: "Google Antigravity high token usage, quota drain and SSD write amplification: version 1.5.31 fixes task-log rewrites; our deterministic output-filtering experiment remains in progress."
---

[← The Autonomous Organization](https://amplifylabsai.com/blog/index.html#autonomous-organization) Field Notes / Experiment in progress · December 14, 2026
Experiment in progress

# Google Antigravity High Usage: Why Am I Paying AI to Read Thousands of Lines of Compiler Output?

**Status:** Active engineering experiment. We measured terminal output bytes on two pre-refinement controlled workloads—not yet real-run tokens, quota impact, runtime, cost, or SSD-write savings.

By David Silva Smith · Amplify Labs AI · AI-assisted writing · December 14, 2026

I use AI coding agents for real engineering work, including building and testing Linux software for [OmaMobile](https://amplifylabsai.com/research/mobile-computing.html). A kernel compilation or verbose test suite can pour thousands of lines into a terminal. Most of that stream is proof that routine steps worked normally.

The model usually needs four things: whether the command passed, where it failed, which early warnings matter and what to check next. Why pay an expensive reasoning model—in tokens, context window space, or quota—to read all the rest?

That question collides with a timely complaint among developers using Google Antigravity: Google Antigravity high token usage, sudden quota drain and excessive disk writes. Before jumping to conclusions, it helps to separate the reports from what we actually observed on our own hardware.

## December 15 update: Google Antigravity 1.5.31 fixes task-log rewrites

Google's December 15, 2026 (UTC) release notes for Antigravity CLI 1.5.31 confirm the background shell-command logging problem: accumulated task output had been rewritten repeatedly, even when only a little new output arrived. The release switches to incremental appends, backs off when writes keep failing, and reduces redundant writes to the local conversation database. See the [official release notes](https://github.com/google-antigravity/antigravity-cli/releases/tag/1.5.31).

If you are running an affected Antigravity CLI version on Linux, finish or safely stop your active work, exit the session, run `agy update && agy --version` from your terminal, verify version 1.5.31 or newer, and restart the agent. If you keep separate installations, check which executable you are updating first with `type -a agy`. The update command is documented in Google's [command reference](https://antigravity.google/docs/cli/reference/).

This is a vendor-reported fix, not a measured result from our workstation. We have not yet verified the new version against a matched long-running build or measured the reduction in disk writes. Our output-filtering experiment still matters: fixing internal log writes does not automatically keep unnecessary compiler output or passing tests out of a model's context, nor does it establish lower token usage or quota consumption.

## Four separate problems that often get lumped together

Developers have posted distinct complaints on the Google AI developer forum. A [December 14 thread on SSD write amplification](https://discuss.ai.google.dev/t/bug-severe-ssd-write-amplification-background-task-logs-task-log-truncated-via-o-trunc-and-rewritten-in-full-every-second-agy-1-5-30-language-server-2-40-0/213749) reports severe background task-log rewrites in one developer's Linux setup. A separate [December 13 thread on quota burn](https://discuss.ai.google.dev/t/excessive-quota-burn-10s-run-command-cap-manage-task-polling-late-compaction/213263) describes another developer's single Windows Desktop session telemetry—pointing to backgrounded commands, repeated status polling, late context compaction and global plugin/MCP tool schemas.

Each thread is its author's unverified individual experience, not a controlled vendor benchmark, a universal regression claim, or proof of what happens on every machine. When I audited my own Linux workstation instead of assuming the worst, the disk reported healthy status and only 3% estimated endurance consumed, while recording 18.112 GB of host writes over 3,517 seconds (roughly 59 minutes, or ~5.15 MB/s across the drive). A short process-level sample showed Antigravity processes contributing roughly 1.1 MB/s recently; I did not establish that Antigravity caused all device writes or reproduce severe every-second log rewrites locally.

Checking the disk and the official documentation clarified something essential for AI coding agent optimization: four different mechanisms live in the same neighborhood, and one tool cannot fix all four:

 Separating context, quota, disk writes, and internal agent storage
 | Layer | What drives it | What deterministic command filtering can and cannot touch | Context window & tokens | System rules, MCP schemas, conversation history, file reads and raw compiler logs or test output inside each turn. | Can shrink noisy command stdout/stderr before it enters the prompt; does not remove unrelated rules or conversation history. | Model quota drain | Five-hour and weekly limits shared across model groups, driven by turn count, prompt size, retries and status-polling loops. | May reduce per-turn payload when commands are wrapped, but does not change agent polling behavior, compaction timing, or quota rules. | Disk writes & SSD write amplification | Compiler artifacts, package caches, OS activity and application logging across the storage device. | Uses a single size-capped rotating diagnostic log for wrapped commands; does not reduce compiler output on disk or vendor app writes. | App-internal logs & databases | Harness-managed background task logs, checkpoints and local transcript databases. | Outside the reach of an ordinary command wrapper; we make no promise that command filtering repairs vendor-internal logging. |
## How to diagnose what is actually eating your context and quota

As Google's official [Context windows and tokens documentation](https://antigravity.google/docs/learn/context-and-tokens/) notes, noisy logs and irrelevant lines compete for attention inside the shared context window, increase latency and consume more quota on every turn—which is why those docs explicitly recommend trimming noisy logs by running targeted tests or failing early. Before changing your setup, run documented checks rather than guessing:

- **Inspect your context split:** In Antigravity CLI, run `/context` to see how tokens divide across messages, tool calls, rules, skills, MCP servers and checkpoints, and use `/compact <focus>` when a thread accumulates dead turns.

- **Check model group quotas directly:** Run `/usage` (or `/quota`) inside a session, or run `agy usage` (or `agy usage --json` for scripts) from your shell in Antigravity CLI v1.5.22+ as documented in the [official model quotas guide](https://antigravity.google/docs/cli/commands/usage/).

- **Compare one command raw vs. filtered:** Run the exact same safe compiler or test command both ways, compare bytes returned, and verify that early errors and exit status remain intact.

- **Measure matched real campaigns:** Track observable tokens, retries and task correctness across comparable multi-step runs with and without filtering before concluding it saves money or quota.

## What if we make the computer do the boring part?

A compiler is already very good at compiling code. A test runner already knows how many tests passed. Ordinary deterministic software can count lines, classify known diagnostic patterns, retain early errors, strip noisy progress-bar redraws and cap output by bytes. None of that requires a frontier language model.

Our experiment puts a deterministic output filter between high-volume commands and the AI agent. Commands execute normally while a private, size-limited rotating log retains raw diagnostic history on disk. Instead of dumping thousands of routine lines into the context window, the filter routes clean test passes to a minimal signal and reserves detailed failure diagnostics for exceptions.

Just as important are the guardrails: when a task explicitly requires machine-readable output or a coverage report, preserve that output contract instead of forcing every command into one summary. Never wrap interactive, credential, or device-lock workflows, and never mask a nonzero exit code or assume a truncated tail tells the whole story.

### How deterministic output filtering routes clean passes vs. failures (conceptual diagram)

1.  01 · Command Build, test, or transfer Runs normally; can emit thousands of routine lines

1. →↓

1.  02 · Procedural filter Deterministic check Verifies exit status, expected test counts, warnings, and early errors

1. →↓

1.
 03a · Clean test pass Minimal PASS signal only No passing-test names or stdout; deterministic next step advances without extra AI turns

 03b · Failure or anomaly Bounded actionable facts to AI Failed test ID, expected vs. actual, early errors, exit code and log ID

Parallel branch ↳

 **Bounded private diagnostic log** Size-limited rotating history; targeted read only when needed

Conceptual architecture illustration, not a live dashboard. The wrapper acts only on commands routed through it and does not alter vendor-internal logging or conversation storage.

## Why should AI read passing tests?

When I wrote software, I didn't read a transcript of every passing test. I ran the suite and looked for what failed. Why should an AI agent work differently?

Reducing test output is one of the cleanest places to apply deterministic output filtering. If all expected tests ran and passed, the runner should return a minimal machine-readable success signal (or rely on trusted exit-status metadata alone). No successful-test names, progress dots, ordinary stdout or stderr, or diagnostic tail needs to reach the language model. And where the next step is predictable—such as advancing a deterministic build pipeline—ordinary code can move forward without spending another model turn.

When a test fails, send only what helps diagnose and fix it: the test identity, the actionable assertion (expected versus actual), relevant stack trace, exit status and a bounded log reference. Full diagnostic output remains accessible privately on disk within size and retention limits for targeted retrieval when deeper inspection is genuinely required.

Crucially, **absence of an error line is never proof of success**. An unexpectedly skipped test, zero tests collected, a drop in test count, coverage falling below an enforced threshold, unparseable or partial results, a runner timeout, or a material warning or policy violation is *not* a clean green run. Never turn a silent crash into `PASS`. And if a user or tool explicitly asks for a coverage report or structured test output, that is a separate output contract rather than routine test noise.

Illustrative example · Clean green pass

```
PASS (exit=0, expected=113, passed=113, skipped=0)
log_ref: logs/run-20261214-example.log

```

No passing-test names, dots, stdout, or tail sent to the model. Predictable next step can run in code.

Illustrative example · Failure or anomaly

```
FAIL (exit=1, ran=113, failed=1, unexpected_skip=0)
test: tests.test_output.TestParser.test_zero_collected
expected: status="FAIL_NO_TESTS"
actual:   status="PASS"
trace:    runner/filter.py:184 in parse_summary
log_ref:  logs/run-20261214-example.log

```

Actionable failure context reaches the AI immediately; full stream stays bounded on disk if deeper lines are needed.

**Illustrative example only:** The two snippets above show the target output contract we are testing—not measured benchmark output or a live production transcript. Our next experiment will test this success-only signal and failure-details policy in real workflows and measure actual input tokens and correctness.

## Historical baseline: two pre-refinement controlled tests

Before adding the failure-only passing-test policy above, our internal engineering agent ran two controlled comparisons on December 14, 2026 using the exact same workload raw versus routed through our first deterministic output filter:

- **Controlled GCC compiler fixture:** a deliberately generated test file producing 3,000 compiler warnings and 1 error (not a real kernel build). Terminal output sent to the caller dropped from **752,077 bytes** to **3,633 bytes** (0.5% retained, 99.5% reduced). Exit status `1` was preserved, and pattern-matched counts matched the fixture's 1 error and 3,000 warnings.

- **Verbose Python unittest run (pre-refinement):** an internal test suite run (113 unit tests). Output dropped from **18,446 bytes** to **5,296 bytes** (28.7% retained, 71.3% reduced), while keeping the parsed summary intact. Because that earlier baseline still passed a bounded summary tail on a passing run, it predates the minimal `PASS` refinement; we have not yet measured new byte or token savings under the failure-only policy.

Across the helper, prototype hook and bootstrap source checks at that baseline, 63 unit tests passed (including 38 filter-specific cases covering early failures followed by 200,000 repeated lines, a 3 MB single line, carriage-return progress updates, signal preservation, secret redaction, disk-full rotation failures and bounded reads).

### Pre-refinement baseline measurements: normalized output retained

 Compiler fixture (GCC) Scale: 0–752,077 B

Raw output 100.0% · 752,077 B

Filtered output 0.5% · 3,633 B

Deliberate 3,000 warnings + 1 error fixture (not a kernel build). Exit 1 preserved.

 Automated test run (pre-refinement) Scale: 0–18,446 B

Raw output 100.0% · 18,446 B

Filtered output 28.7% · 5,296 B

Verbose Python unittest run (113 tests) before failure-only signal policy. Summary preserved.

 December 14, 2026 pre-refinement controlled workload measurements (same command, raw vs. filtered)
 | Controlled workload | Raw output | Filtered output | Retained / reduced | What it does not prove | Compiler fixture (3,000 warnings, 1 error) | 752,077 bytes | 3,633 bytes (exit 1 preserved) | 0.5% retained (99.5% reduced) | Synthetic fixture, not a real kernel build; not tokens, runtime, or cost savings | Verbose Python unittest run (113 tests) | 18,446 bytes | 5,296 bytes (summary intact) | 28.7% retained (71.3% reduced) | Predates failure-only test policy; single small suite, not a multi-session campaign |
Each panel normalizes a workload to 100% of its own raw byte count (separate scales: 752,077 B vs. 18,446 B; the 0.48% compiler bar is drawn at minimum visible stroke width). Byte counts are not model tokens, quota savings, dollar costs, speedups, or SSD write reductions, and these baseline tests predate the failure-only passing-test refinement.

**Important boundary:** As of this writing, the failure-only passing-test refinement has been adopted as our internal engineering policy, while runner implementation, regression testing (covering clean pass, failures, unexpected skips, zero tests collected and missing evidence), and live rollout remain in progress—not yet deployed or measured in production. Source-tested profiles are not universal automatic enforcement, and a command wrapper does not repair a vendor's internal conversation database or background logging implementation.

## Try this with your AI coding agent

You do not need our internal software to test this workflow. Add an instruction like this to your agent prompt or project rules, then run a noisy build or test command raw and filtered once to verify that failures, early warnings, coverage requirements and exit codes survive intact:

Before running a verbose build, test, transfer, or log-follow command, use deterministic output filtering where safe. On a verified clean test pass where all expected tests ran without unexpected skips, missing tests, coverage regressions, or material warnings, return only a minimal machine-readable status (such as PASS with trusted exit status and reliable counts)—no passing-test names, progress dots, ordinary stdout/stderr, or diagnostic tail. On any failure or anomaly, return the exit status, failing test identity, expected versus actual details, early errors/warnings and a byte-bounded diagnostic tail alongside a private size-limited log reference for targeted follow-up. Never hide failures, turn a silent crash into success, alter interactive commands, or suppress explicitly requested coverage or machine-readable outputs. Measure raw versus filtered output on the same safe workload and verify diagnostic accuracy.

This fits directly into a broader lesson from operating multi-agent workflows: [the new software engineer engineers the system that writes the software](https://amplifylabsai.com/blog/engineering-the-ai-engineering-system.html). A build should surface real errors and warnings. A test suite should speak up when something fails or looks suspicious—and stay quiet when everything passes.

## Experiment in progress: what we still do not know

**This remains an experiment in progress.** We do not know yet how much deterministic output filtering and failure-only test reporting save in real model tokens, quota consumption, disk wear, dollar cost, or engineering time across comparable multi-hour coding campaigns. Measuring matched real runs—and verifying that agents never miss early warnings or silent failures—is the next step.

Use deterministic software for deterministic work; reserve expensive reasoning for exceptions and decisions.

## Follow the experiment as results come in

Subscribe to **One Minute AI** for practical experiments, measured lessons and techniques you can use right away—or explore our broader engineering orchestration research.

 [Subscribe to One Minute AI →](https://amplifylabsai.com/newsletter.html) [Explore engineering orchestration research →](https://amplifylabsai.com/research/orchestration.html)

**Research status & disclosure:** Experiment in progress. AI-assisted writing based on David Silva Smith's documented December 14, 2026 workstation disk-write audit, pre-refinement controlled byte tests, and adopted engineering standard for failure-only test output (implementation and live campaign measurement still pending). Controlled byte measurements are historical baselines predating the passing-test refinement—not a claim of lower token bills, quota relief, faster runtime, or reduced SSD wear in production. References to [Google Antigravity context/token docs](https://antigravity.google/docs/learn/context-and-tokens/) and [CLI quota docs](https://antigravity.google/docs/cli/commands/usage/) reflect documented features checked December 14, 2026; the linked [December 13 quota thread](https://discuss.ai.google.dev/t/excessive-quota-burn-10s-run-command-cap-manage-task-polling-late-compaction/213263) and [December 14 SSD write-amplification thread](https://discuss.ai.google.dev/t/bug-severe-ssd-write-amplification-background-task-logs-task-log-truncated-via-o-trunc-and-rewritten-in-full-every-second-agy-1-5-30-language-server-2-40-0/213749) reflect their respective authors' community reports, not our own replication. Google's December 15 release confirms the background task-log problem and describes its fix, but does not establish the severity on our hardware or confirm the separate quota report.

 Experiment in progress

### Don't pay AI to read passing test logs.

Pre-refinement byte baseline: 99.5% fewer bytes on a compiler fixture, 71.3% fewer on a unit-test suite. Failure-only test implementation and live token/quota measurements pending.

### In this field note

1. December 15 update: Antigravity 1.5.31

1. Four separate problems

1. How to diagnose your usage

1. Let software do the boring part

1. Why should AI read passing tests?

1. Pre-refinement baseline

1. Copyable agent prompt

1. Status & unknowns

### Related research

- [The new software engineer engineers the system that writes the software. →](https://amplifylabsai.com/blog/engineering-the-ai-engineering-system.html)

- [More AI isn't always better AI: we tested Pstack.](https://amplifylabsai.com/blog/pstack-ai-engineering-experiment.html)

- [Autonomous Engineering & Orchestration →](https://amplifylabsai.com/research/orchestration.html)

- [The Autonomous Organization series →](https://amplifylabsai.com/blog/index.html#autonomous-organization)
