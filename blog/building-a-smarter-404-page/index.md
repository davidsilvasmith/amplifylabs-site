<!-- discovery:md -->
---
title: "AI built our search engine. The hard part was getting a robot to hold a flashlight."
url: https://amplifylabsai.com/blog/building-a-smarter-404-page/
description: "How we built a useful, fast, private missing-page experience with AI assistance, ordinary JavaScript and an animated robot that needed a few anatomy lessons."
---

[← All insights](https://amplifylabsai.com/blog/)Notes from the Field / AI-assisted design and engineering / December 12, 2026

# AI built our search engine. The hard part was getting a robot to hold a flashlight.

One small website feature turned into a lesson about fast software, visual judgment and why AI-generated work still needs a human looking at the result.

By David Silva Smith · Amplify Labs AI

I wanted to make our website's page-not-found screen a little more useful and a lot more fun. I imagined a robot with a flashlight searching for the missing page.

We ended up with a remarkably fast little search engine. We also ended up with a robot whose arm looked like it was growing out of its chest.

Guess which part took more rounds of feedback.

[Break a link on purpose →](https://amplifylabsai.com/blog/omamoblie-pixel-11-pro-xl)
This deliberately misspelled address lets you try the actual error-page experience. It is not a link to a new article or a simulated screenshot.

![Two actual browser-rendered robot illustrations: earlier shoulder and arm overlap the chest; corrected robot has shoulders on both outer edges of the torso, distinct elbow joints and a separate flashlight handle](https://amplifylabsai.com/assets/field-notes/404/robot-before-after.jpg)
Before and after: cropped screenshots of the actual vector illustration from local browser tests. On the right, the corrected shoulder sockets, arm segments and grip make the pose much more believable. These are development captures, not a live traffic or usability study.

## What if a broken link helped you find the right one?

A typical error page announces that the page you wanted doesn't exist. Fine. But the visitor's problem isn't that they need to learn what a 404 error is. It's that they still want to find something.

So we changed the goal. Instead of a large error number, we say “We couldn't find it.” If the original address resembles a real page, we put a suggestion near the top: “Is this close to what you wanted?” A search box underneath lets visitors look for something else without replacing that original suggestion. Normal navigation and a broken-link reporting option remain available.

That recovery-first approach is consistent with [Google's guidance on helpful missing-page experiences](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors/). If a page has definitely moved, redirect it to its actual replacement. For a genuinely missing page, keep the error response and give visitors a useful way forward rather than automatically sending them somewhere unrelated.

## We used AI to build the search. We didn't need AI to run it.

Our site already has a sitemap: a small file listing the public page addresses. Why pay a model to discover the pages when the website already knows where they are?

The error page downloads that list from our own website and runs a small search algorithm in the visitor's browser. It breaks addresses and search terms into words, looks for exact matches, tolerates small spelling errors (including swapped neighboring letters), and checks a hand-written list of names and related words. It gives stronger matches higher scores, and declines to make a recommendation when the evidence is too weak.

| Try typing | Why a match can work | `newsleter` | A missing letter in “newsletter.” | `Dave` or `David` | Known aliases and our About-page keywords. | `robotics` | Curated topic keywords point to our MSU Design Day notes. | `dog` and `animal` | No general understanding of meaning. We have not taught it that relationship. |
It's not a general-purpose semantic search engine. It doesn't index the body of every article, and it can't infer every synonym. For a relatively small website, though, that is an acceptable trade-off. New addresses become candidates as the sitemap grows. The curated vocabulary can be improved as real needs emerge.

**70**indexed pages at test time

**0.68 ms**median search computation

**$0**model inference cost per search

December 12 development measurements: 760 local Node.js ranking trials on the alias-enabled implementation (95th percentile 1.15 milliseconds); network download, the 100-millisecond typing debounce and rendering are excluded. Later visual fixes preserved the ranking code. These are not end-to-end visitor loading measurements or a guarantee for every device.

How much does it download? The corrected page contains the illustration and the search code in a single 45.0 KB document. The sitemap was 7.3 KB and the small logo 0.6 KB, for 52.9 KB of uncompressed source in total at that snapshot. Compressing the HTML locally with gzip reduced it to 15.4 KB. Actual transfer size depends on the server, caching and compression. No extra robot image, video, external search provider or model is required.

Typed search terms stay in the browser, and the error document has no analytics loader. The browser still requests the website and its sitemap; ordinary hosting logs may record the originally requested address. We don't need to send the search words to a third-party service.

## Then came the robot anatomy lesson.

The illustration uses scalable vector graphics: drawn shapes and gradients rendered by the browser, with a short animation that moves the head, eyes, forearm and searchlight. The beam reveals parts of a stylized site map. It is an illustration, not a second AI agent doing the search.

I liked the functionality almost immediately. But the robot looked flat, then the grip looked wrong, and then I noticed the most obvious problem: the arm didn't appear to connect to its shoulder in a believable way. I pointed out the problem. The assistant initially interpreted it as a flashlight-angle defect and kept correcting the beam instead.

It took a much more specific correction about the arm's attachment before we redesigned the torso with lateral shoulder sockets, clearly separated upper arms and elbows, and an actual handle for the flashlight.

Here's the engineering lesson: a geometrically aligned beam can pass an automated test while the picture still looks wrong to a human. Inspecting the actual rendered result is a different job from checking the numbers. We needed both.

## Keep the fun without making visitors wait

We made the scan stop after 4.4 seconds, and users who prefer reduced motion get a stationary pose. That is informed by the [World Wide Web Consortium's guidance on moving content](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide); it is not a claim of a comprehensive accessibility audit. The search doesn't wait for the animation. The page retains normal navigation even if JavaScript or the sitemap fails.

We tested representative typo and topic searches, the recommendation staying fixed while someone types a different query, failure fallbacks, motion settings and mobile layouts in local browser fixtures. We checked the actual rendered desktop and mobile screenshots. The final illustration change left the search script byte-for-byte unchanged.

Those checks establish useful behavior in our test environment. They don't establish how many actual visitors recover a failed navigation, and we haven't measured a reduction in abandonment or an increase in conversions.

## One Minute AI: improve the page nobody wants to see

If you have a website, try intentionally misspelling one of your own article or product addresses. Can you get to the page you meant to visit? Can you do it on your phone? If the experience is poor, give your AI coding assistant this prompt:

Review my website's page-not-found experience as a visitor, a web engineer and an accessibility reviewer. Start by inspecting the actual page and sitemap. Recommend a way to recover from a mistyped address before adding decorative effects. Prefer browser-local search, exact words, bounded typo matching and a small vocabulary of relevant aliases; do not add a language model or a server unless you can justify it. Keep the original address suggestion separate from new search results. Preserve working navigation without JavaScript, respect reduced-motion settings, and keep genuine missing pages returning the appropriate error status. Make a small test set of real and fictional addresses, unrelated searches and blocked-resource cases. Render and inspect both desktop and mobile views, measure the downloaded bytes and report search computation separately from network time. Do not claim a user outcome you have not measured.

Try at least one known typo, one unrelated word, a mobile-sized screen and a test with scripts disabled. Have a human inspect the result before shipping. If you migrate addresses, preserve appropriate redirects rather than relying on the error page to repair avoidable broken links.

## What this tiny project taught us

AI can make it dramatically easier to build the software you want. But the smartest implementation is sometimes a small conventional program, and the most useful review is sometimes a person saying, “Look at the arm.”

Build for the visitor's real problem. Use the simplest tool that solves it. Then look at what you actually built.

This field note was developed with AI assistance from the documented December 12 build, public website source, local test records and original browser-rendered illustrations. The figures describe the development snapshot before this article was added. We have not independently established real-user performance or conversion improvement.

[Get one useful AI tip each week →](https://amplifylabsai.com/newsletter.html)[Explore an engineering problem with us →](https://amplifylabsai.com/services.html#inquiry)

The takeaway

### Use AI to build software. Use ordinary software where it works better.

Good error recovery helps people get back to what they were trying to do. The animation should support that experience, not delay it.

### Try the experience

[A deliberately misspelled page →](https://amplifylabsai.com/blog/omamoblie-pixel-11-pro-xl)

### Related research

[When search finds the right document but loses the answer →](https://amplifylabsai.com/blog/ai-retrieval-cut-off-answer.html)

[Does more AI engineering process help? →](https://amplifylabsai.com/blog/pstack-ai-engineering-experiment.html)

[Iterating toward better AI-generated work →](https://amplifylabsai.com/blog/iterative-ai-quality-engineering.html)
