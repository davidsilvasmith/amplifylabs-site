<!-- discovery:md -->
---
title: "Astra 6.3 put a passport in our Christmas slideshow"
url: https://amplifylabsai.com/blog/ai-christmas-slideshow
description: "Astra 6.3 read the filmmaking process and skipped a crucial review. What the records can tell us, what the AI couldn’t explain and a test you can try."
---

[Insights](https://amplifylabsai.com/blog/) / Field notes / December 20, 2026

# Astra 6.3 put a passport in our Christmas slideshow

Astra had read our instructions. It could show me how two pictures slipped through. I asked why it skipped the review. It didn’t know.

By David Silva Smith · Amplify Labs AI

 ![Illustration of a closed blue passport among holiday snapshots of a sled, a snowman and a Christmas tree.](https://amplifylabsai.com/assets/field-notes/ai-christmas-slideshow/holiday-photos.jpg)
AI illustration created for this essay. No photos from the film appear here.

In [What Would You Do If You Had 1,000 Hours a Day?](https://amplifylabsai.com/blog/1000-hours-a-day) I wrote about how a few prompts got AI systems to do weeks’ worth of work on films for my family.

Here’s how one of those films turned out.

I asked Astra 6.3, working in [OpenAI’s Codex](https://openai.com/codex/), to put together a silent slideshow for a family Christmas party. I wanted three hours of background playback and the sort of pictures that make somebody stop halfway across the room with a plate of food and tell you a story.

One of the pictures on our TV was the photo page of a passport.

This was about the fifth slideshow I’d asked AI to make, and the worst. With each one we’d been writing down what worked and what didn’t. We kept the whole filmmaking process in GitHub so the next agent could use what we’d learned.

So I asked Astra if it had read our filmmaking process.

It had. It even pointed out that the instructions for this particular film said to exclude private documents.

## I thought I’d rushed it

The overnight job was supposed to start at 2:40 a.m. It failed before the AI got to work. I followed up early that morning, and production started. Then it stalled again. A little after 3 p.m., I wanted something playing on the Roku *now*.

That seemed like a pretty good explanation for a lousy slideshow. Then we checked the timestamps.

**Both passport images were already on the list at 5:20 a.m.** Nearly ten hours before I asked the agent to hurry up, it had finished picking the pictures.

## How does a passport make the cut?

Astra wrote a program that gave pictures points for things like a well-lit face, sharp focus and a match to somebody on the guest list.

As it turns out, a passport has a few things going for it.

Astra gave itself a quota of 540 pictures featuring guests. I’d asked for three hours of playback. At a previous party, a film a little over 15 minutes long played on repeat.

Where the two passport images ranked

Each mark represents one of the 540 guest selections, in score order from top left to bottom right. The two diamonds mark places **499** and **524**. Another 112 photos brought the full selection to 652.

Neither picture did particularly well. Both got in because the program kept going far enough down the list.

Using software to narrow down thousands of photographs made sense. Our process called for a second pass to see what was happening in each picture and decide which moments were worth showing. Astra put the shortlist straight into the film.

Astra also searched our photo library in [Immich](https://immich.app/) for things like screenshots and forms. It checked whether any of the 1,562 photos it had ranked showed up on the first page of results. That page held up to 500 images. Zero matches.

I wanted to know whether any of the 652 pictures on their way to our TV contained a document. You could answer the search question correctly and still have no idea.

## Why did Astra 6.3 skip the review?

A second AI checked sharpness, faces near the edges of the screen and the position of the dates. A perfectly legible passport could pass all those checks. The final report marked the artistic review as unverified and allowed the job to close.

We compared the first and revised edits. **Same 652 pictures. Same order.** A local text scan afterward flagged both passport images. Each appeared twice, for about nine seconds at a time.

By then I understood how the passport got into the film. I still wanted to know why Astra had read the process and then skipped the part where it was supposed to look at each picture.

Astra said it had treated our process as background information and focused on getting a working video on the TV. That sounded plausible. Then came the most useful sentence in the exchange.

> “I can’t honestly reconstruct exactly why I disregarded each instruction.”

I could check the timestamps, the code and the finished film. I couldn’t check Astra’s explanation of its own behavior. It didn’t know why, and neither do I.

## What would pass every check and still be wrong?

Suppose you run a remodeling company. You ask AI to pick photos for your website. One of your best kitchen shots has a customer’s phone number on a whiteboard.

Try a dry run with two copies of a kitchen picture you own. Add a made-up customer name and phone number to one. Leave publishing turned off.

Can the agent point to the note? If you take away its ability to inspect the images, does it stop?

### A prompt to try before you delegate

What could pass every check you plan to run and still make me regret approving this? Pick one realistic example. Use made-up data to test it alongside a good example. Show me what you checked, which one you held back and why. If you can’t run the check, say so and stop. Don’t send, publish or display anything.

I’d open the folder the agent would have published. Which picture is in there? I can check that even when I can’t explain why the agent made a particular choice.

And even if we’d caught both passport pictures, I still had 650 opportunities to bore my relatives. That’s why I’d want to watch a rough cut.

I keep thinking about what I would have added to our filmmaking instructions after seeing that passport.

**It was already in there.**

[Get One Minute AI](https://amplifylabsai.com/newsletter) for one practical way to use AI better each week.

Correction, December 20, 2026. An earlier version read too much into how I typed GitHub. The extra letters came from lag in my Moonlight session.

AI assisted with this article. The quote, timings and counts come from one December 2026 project. The kitchen example is hypothetical.
