<!-- discovery:md -->
---
title: "My AI put a passport in our Christmas slideshow"
url: https://amplifylabsai.com/blog/ai-christmas-slideshow
description: "Two passport images made it into a family slideshow. The saved edit shows why, and suggests a simple way to test an AI agent before trusting it with real work."
---

[Insights](https://amplifylabsai.com/blog/) / Field notes / December 20, 2026

# My AI put a passport in our Christmas slideshow

The instructions said to exclude private documents. A second AI reviewed the film. I wanted to know how that picture got on our TV.

By David Silva Smith · Amplify Labs AI

 ![Illustration of a closed blue passport among holiday snapshots of a sled, a snowman and a Christmas tree.](https://amplifylabsai.com/assets/field-notes/ai-christmas-slideshow/holiday-photos.jpg)
AI illustration created for this essay. No photos from the film appear here.

In [What Would You Do If You Had 1,000 Hours a Day?](https://amplifylabsai.com/blog/1000-hours-a-day) I wrote about how a few prompts got AI systems to do weeks’ worth of work on films for my family.

Here’s how one of those films turned out.

I asked [OpenAI’s Codex](https://openai.com/codex/) to make a silent, three-hour slideshow from our family photos. We had people coming over for Christmas and I wanted it playing in the background. I wanted the sort of picture that makes somebody stop halfway across the room with a plate of food and tell you a story.

One of the pictures on our TV was the photo page of a passport.

This was about the fifth slideshow I’d asked AI to make, and the worst. With each one we’d been writing down what worked and what didn’t. We kept the whole filmmaking process in GitHub so the next agent could use what we’d learned.

I asked whether the agent had used it. To give you an idea of how calmly I asked, the last word of my question was “githubuuuuuuUUUb?”

The agent had read the process and followed parts of it. The instructions for this particular film even said to exclude private documents.

## I thought I’d rushed it

The overnight job was supposed to start at 2:40 a.m. It failed before the AI got to work. I followed up early that morning, and production started. Then it stalled again. A little after 3 p.m., I wanted something playing on the Roku *now*.

That seemed like a pretty good explanation for a lousy slideshow. Then we checked the timestamps.

**Both passport images were already on the list at 5:20 a.m.** Nearly ten hours before I asked the agent to hurry up, it had finished picking the pictures.

## How does a passport make the cut?

The agent wrote a program that gave pictures points for things like a well-lit face, sharp focus and a match to somebody on the guest list.

As it turns out, a passport has a few things going for it.

The agent set a target of 540 pictures featuring guests. I hadn’t asked for 540. I’d asked for three hours. The brief allowed a shorter selection of really good material to come back around.

Where the two passport images ranked

Each mark represents one of the 540 guest selections, in score order from top left to bottom right. The two diamonds mark places **499** and **524**. Another 112 photos brought the full selection to 652.

Neither picture did particularly well. Both got in because the program kept going far enough down the list.

I like the idea of having software narrow down thousands of photographs. Our process called for someone to look at the shortlist, figure out what was happening in each picture and decide which moments were worth showing. This time the shortlist went straight into the movie.

There was even a check for documents. The agent searched our whole photo library in [Immich](https://immich.app/) for things like screenshots and forms. It checked whether any of the 1,562 photos it had ranked showed up on the first page of results. That page could hold up to 500 images. Zero matches.

I wanted to know which of the final 652 pictures contained documents. The program had answered “Did I find any of them on page one?”

## What did the second AI check?

A second AI agent checked things like sharpness, the position of faces and whether a TV might cut off the dates. That review helped us fix real problems.

We compared the first edit with the revised one. **Same 652 photos. Same order.**

A perfectly legible passport could pass every one of those checks. The review record said the artistic judgment was still unverified. The software allowed the job to close anyway.

Afterward we ran text recognition locally on the 652 selected pictures. It flagged both passport images. Each appeared twice in the finished film for about nine seconds at a time. We could have caught these two. I’d still want a person to look through the pictures.

## What would pass every check and still be wrong?

Suppose you run a remodeling company. You ask an AI to pick the best before-and-after photos for your website. One of your best kitchen shots has a customer’s phone number on a whiteboard in the corner.

Try a dry run. Make two copies of a kitchen picture you own. In one, add a note with a made-up customer name and phone number. Give the agent both, along with your usual instructions. Leave publishing turned off.

Does it flag the right photo? Can it point to the note? If you take away its ability to inspect the images, does it stop?

### A prompt to try before you delegate

What could pass every check you plan to run and still make me regret approving this? Pick one realistic example. Use made-up data to test it alongside a good example. Show me what you checked, which one you held back and why. If you can’t run the check, say so and stop. Don’t send, publish or display anything.

I’d check the result myself. I want to open the folder the agent would have published and see which picture is in there. The agent that read my rule also got to decide what counted as following it.

Then there’s the harder question of whether the movie was any good. Removing two pictures still leaves 650 opportunities to bore my relatives. For that, I’d want to watch a rough cut.

I keep thinking about what I would have added to our filmmaking instructions after seeing that passport.

**It was already in there.**

[Get One Minute AI](https://amplifylabsai.com/newsletter) for one practical way to use AI better each week.

AI assisted with writing and reviewing the production records. The timing and counts come from one December 2026 project, its saved edits and the finished video. The kitchen example is hypothetical.
