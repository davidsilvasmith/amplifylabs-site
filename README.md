# Amplify Labs AI

Applied AI research portfolio. Static HTML, CSS, SVG and a small progressive-enhancement script; no build step or third-party runtime dependencies.

## Local preview

Run `python3 -m http.server 8000` at the repository root and open http://localhost:8000. Research pages are in `research/`, editorial content in `blog/`. The new stylesheet is `lab.css`; older blog source remains in place but is not promoted by the new index.

## Deployment

GitHub Pages is enabled in the repository metadata. The existing `CNAME` is preserved as `amplifylabsai.com`. At the December 8, 2026 audit, that domain still served the older WordPress site. Publishing files to GitHub does not by itself change DNS. Verify Pages source/build, domain control, HTTPS, legacy URL coverage and DNS records before cutover. Preserve mail records and a WordPress backup. Google Analytics uses the site's historical measurement ID, configured in analytics.js. The production-only tag loads after visitor opt-in. Contact links use the previously published business email and phone. The State of AI study is an interest page, not a live survey.

## Content policy

Describe active research as research; distinguish demonstrations from production readiness. Illustrations are conceptual and contain no private data. Avoid unverified customer claims, invented benchmarks, private project artifacts, or misleading live-status indicators. Keep public links and research statuses current.

## Website analytics

`analytics.js` is the single consent-gated loader for the production domain. New public marketing pages must include `<script defer src="/analytics.js"></script>` exactly once in their head. Do not include it on native/embedded survey response pages or the 404 page. Do not reintroduce legacy inline tags. The website sends one manual page view after opt-in and allowlisted intent events: `newsletter_visit_intent`, `newsletter_signup_intent`, `business_visit_intent`, `business_inquiry_intent`, `contact_email_intent`, `contact_phone_intent`, `survey_open_intent`. These are not confirmed subscriptions, leads or responses. No form values or full link destinations are included in custom events. Review Google Analytics stream enhanced-measurement settings for automatic collection, verify privacy and production consent behavior, and verify live events in Realtime or DebugView before calling collection verified. Preview hosts are excluded. See `/privacy.html`.
