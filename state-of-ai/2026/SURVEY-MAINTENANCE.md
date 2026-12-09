# Michigan State of AI 2026 — static-first survey maintenance

The questionnaire renders instantly from `survey-schema.js`, a public, versioned snapshot of the live Google Form
schema. The Apps Script bridge connects in the background only to (1) verify the schema version and (2) obtain the
submission token. Nothing sensitive is stored in the snapshot: it is the public questionnaire text only.

## After ANY edit to the Google Form (one maintenance step)

1. In Apps Script run `refreshSchema()` (or wait up to 1 hour for its cache) so the backend serves the new schema.
2. From the site repository root run:

   ```
   node scripts/sync-survey-schema.mjs
   ```

   It opens the live page in an anonymous headless browser, records the schema the page's own bridge receives
   (never the token or any answer), and rewrites `state-of-ai/2026/survey-schema.js`. Commit that file.
   `--check` exits 1 when the committed snapshot differs from the live schema (usable in CI or a reminder).

Requires Node with `playwright` and a Chromium (`CHROMIUM_PATH`, default `/usr/bin/chromium`; `PLAYWRIGHT_MODULE` may
point at the module; set `TMPDIR=/tmp` if the temp path is long). A cold Apps Script start can take up to ~30 s.

## If the snapshot is stale

Visitors still get the questionnaire immediately. When the handshake reports a different version, the page adopts the
live schema, keeps only answers to questions that are unchanged, clears answers to changed questions, returns to the
first step and shows a notice asking the visitor to review. A stale snapshot is never submitted: payloads always
carry the live version. Re-run the step above to remove the notice.

## Behaviour summary

* No snapshot (file missing/invalid) → previous behaviour: wait for the live schema, then Google Form fallback.
* Backend slow/blocked → questionnaire stays usable; the connection retries in the background (3 retries); a notice
  with the Google Form link appears only if all attempts fail. Answers stay in memory only.
* Submit → waits for the connection, requests a fresh token when the held one is near expiry (tokens last 2 h), and
  shows "recorded" only after a backend receipt. Unconfirmed submissions keep the same token so a retry cannot
  create a duplicate.

## Tests

`TMPDIR=/tmp node scripts/test-static-first.mjs` serves the staged files at the live origin through request
interception (real CSS, real bridge for the `live-*` scenarios, a protocol-faithful fake bridge for the rest). It
never submits a real response.
