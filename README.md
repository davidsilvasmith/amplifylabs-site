# Amplify Labs AI

Applied AI research portfolio. Static HTML, CSS, SVG and a small progressive-enhancement script; no build step or third-party runtime dependencies.

## Local preview

Run `python3 -m http.server 8000` at the repository root and open http://localhost:8000. Research pages are in `research/`, editorial content in `blog/`. The new stylesheet is `lab.css`; older blog source remains in place but is not promoted by the new index.

## Deployment

GitHub Pages is enabled in the repository metadata. The existing `CNAME` is preserved as `amplifylabsai.com`. At the December 8, 2026 audit, that domain still served the older WordPress site. Publishing files to GitHub does not by itself change DNS. Verify Pages source/build, domain control, HTTPS, legacy URL coverage and DNS records before cutover. Preserve mail records and a WordPress backup. Google Analytics uses the site's historical measurement ID, configured in analytics.js. The production-only tag uses regional consent defaults without an automatic pop-up; existing refusals and Global Privacy Control suppress the tag. Contact links use the previously published business email and phone. The State of AI study is an interest page, not a live survey.

## Content policy

Describe active research as research; distinguish demonstrations from production readiness. Illustrations are conceptual and contain no private data. Avoid unverified customer claims, invented benchmarks, private project artifacts, or misleading live-status indicators. Keep public links and research statuses current.

## Website analytics

`analytics.js` is the single regional-consent-aware loader for the production domain. New public marketing pages must include `<script defer src="/analytics.js"></script>` exactly once in their head. Do not include it on native/embedded survey response pages or the 404 page. Do not reintroduce legacy inline tags. There is no automatic pop-up. Default analytics cookie storage is granted in the United States and denied elsewhere; Google may receive cookieless pings in denied regions. The voluntary footer link is labeled Cookie preferences; Accept optional cookies grants analytics cookies and Reject optional cookies turns off the tag entirely. Use familiar cookie terminology in the controls and retain accurate Google Analytics disclosure in the privacy policy. Existing refusals and Global Privacy Control are honored. Advertising consent remains denied globally. The website sends one manual page view when the tag runs and allowlisted intent events: `newsletter_visit_intent`, `newsletter_signup_intent`, `business_visit_intent`, `business_inquiry_intent`, `contact_email_intent`, `contact_phone_intent`, `survey_open_intent`. These are not confirmed subscriptions, leads or responses. No form values or full link destinations are included in custom events. Review Google Analytics stream enhanced-measurement settings for automatic collection, verify privacy and production consent behavior, and verify live events in Realtime or DebugView before calling collection verified. Preview hosts are excluded. See `/privacy.html`.

## Brand identity

The site follows the Amplify Labs AI company identity published on its LinkedIn page: navy logo mark (#000a72), a deep navy / electric blue / cyan palette with restrained violet and magenta accents, and a clean sans-serif. Design tokens live in `lab.css :root` (`--navy`, `--blue`, `--cyan`, `--violet`, `--magenta`, `--deep`, `--mint` = cyan accent on dark surfaces). Legacy article pages use `css/style.css`, mapped to the same palette. Canonical logo files (official wordmark PNGs from the company's Drive brand folder) are in `assets/brand/`; see its README for provenance. `mark.svg` (favicon) is a vector trace of the LinkedIn logo, since no original vector was available; replace it when one is supplied. The exact brand typeface and an official brand guide were not available, so the palette is derived from sampling. Do not tint photographs or video.

## Discovery layer (structured data, Markdown, llms.txt)

`python3 scripts/build-discovery.py` regenerates, from the public pages listed in `sitemap.xml`: linked Organization/WebSite JSON-LD on the homepage, Article JSON-LD on blog articles without their own block, a Markdown rendition of every page (`page.html` -> `page.md`, `dir/index.html` -> `dir/index.md`, advertised with `<link rel="alternate" type="text/markdown">`), `/llms.txt` and `/llms-full.txt`, and a conservative `<meta>` policy (upgrade-insecure-requests, object-src none, base-uri self, referrer). **Run it after adding or editing any page and commit the output**; `python3 scripts/build-discovery.py --check` (also run by `scripts/ci/discovery-check.yml.template` (copy to `.github/workflows/` with a token that has workflow scope; the relay token lacks it) or run it before each push) fails on stale or invalid output. Add new public pages to `sitemap.xml` first. Pages with noindex or absent from the sitemap are excluded. Do not put private content in public pages: the generator republishes page text verbatim.

GitHub Pages limits: no custom response headers (no HSTS/CSP/X-Frame-Options headers, a `<meta>` CSP cannot express frame-ancestors) and no Accept-header content negotiation; Markdown is available only at the explicit `.md` URLs. No agent card, MCP or WebMCP endpoint exists because there is no real public agent service to describe.
