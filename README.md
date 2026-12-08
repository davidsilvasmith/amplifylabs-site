# Amplify Labs AI

Applied AI research portfolio. Static HTML, CSS, SVG and a small progressive-enhancement script; no build step or third-party runtime dependencies.

## Local preview

Run `python3 -m http.server 8000` at the repository root and open http://localhost:8000. Research pages are in `research/`, editorial content in `blog/`. The new stylesheet is `lab.css`; older blog source remains in place but is not promoted by the new index.

## Deployment

GitHub Pages is enabled in the repository metadata. The existing `CNAME` is preserved as `amplifylabsai.com`. At the December 8, 2026 audit, that domain still served the older WordPress site. Publishing files to GitHub does not by itself change DNS. Verify Pages source/build, domain control, HTTPS, legacy URL coverage and DNS records before cutover. Preserve mail records and a WordPress backup. No analytics or external form endpoint is configured in this release; contact links use the previously published business email and phone. The State of AI study is an interest page, not a live survey.

## Content policy

Describe active research as research; distinguish demonstrations from production readiness. Illustrations are conceptual and contain no private data. Avoid unverified customer claims, invented benchmarks, private project artifacts, or misleading live-status indicators. Keep public links and research statuses current.
