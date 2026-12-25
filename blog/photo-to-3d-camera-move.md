<!-- discovery:md -->
---
title: "This camera move never happened. It started as a photo."
url: https://amplifylabsai.com/blog/photo-to-3d-camera-move
description: "A camera flies out of a baby’s mouth and past a yogurt spoon. Nobody filmed it. How we rebuilt a room around one family photo, and the check that fooled us."
---

[Insights](https://amplifylabsai.com/blog/) / Field notes / December 25, 2026

# This camera move never happened. It started as a photo.

The camera starts in the dark, slides out between a baby’s lips and glides past a yogurt-covered spoon. Nobody filmed any of it.

By David Silva Smith · Amplify Labs AI

The finished shot, 11 seconds with sound. [Watch on YouTube](https://youtube.com/shorts/G51uQd1-7xY).

![A baby in a high chair holds a yogurt-covered spoon toward the camera, with yogurt around her mouth and a brick wall behind.](https://amplifylabsai.com/assets/field-notes/photo-to-3d-camera-move/original-photo.jpg)
The photo it came from.

That’s my daughter, a spoon and a lot of yogurt, all in one phone photo. There’s no video of this moment from any of these angles.

I asked an AI agent, Claude Code, to turn the picture into a real three-dimensional scene and move a camera through it. It did the building in [Blender](https://www.blender.org/), a free 3D program. I watched the results and typed notes about what looked wrong.

There was plenty to type. We were on version 10 when I said it was awesome, a little under two days after I asked for real 3D.

## It matched the photo. It still looked fake.

The early versions cut the photo into layers or wrapped it over a rough shape, like a slide projected onto a sculpture. From the exact spot where the photo was taken, it looked right. Move the camera and it went flat.

By the agent’s own measurement, one of those versions was within about 1% of the original photo. That sounds like an excellent score. It was also nearly meaningless.

**A photo projected back at itself will always match.** The test was grading the answer with a copy of the answer.

Next the agent tried new skin, new light and new shadows. That fixed the flatness and gave us a new problem. My note said it “looks like a video game from 25 years ago.”

## So we built the room

I suggested modeling the whole scene, walls and floor included. Put a virtual camera where the phone had been and compare what it sees with the photo. Once those line up, go wherever you want.

The one photo couldn’t show what was behind the high chair. Other pictures taken in the same room on other days could, along with a phone video. They supplied the rug, the floorboards and the rest of the brick wall.

The bricks turned out to be the best tool in the house. They come in even rows, so the agent used them as a ruler to work out how big the room was and where each photo had been taken.

Even then, the numbers nearly fooled us. The solution with the best score had lined up the wrong row of bricks, putting things about six inches off. The agent caught it by comparing the actual bricks from one photo to the next.

The finished room scored about 2% away from my photo, a little worse than the flat version. (These weren’t set up as a formal comparison.) My note on the flat one was “everything looks flat.” My note on the room was “great!”

Behind the scenes, 28 seconds. The shot is on the left. On the right, the yellow outline is the virtual camera. [Watch on YouTube](https://youtu.be/FHI02oV4DrY).

1. ![Wire outlines of a baby in a high chair, two tall vases, brick walls and a floor.](https://amplifylabsai.com/assets/field-notes/photo-to-3d-camera-move/wireframe.webp)
**Measure.** The room and everything in it, at real size.

1. ![The same scene as smooth, unpainted gray shapes.](https://amplifylabsai.com/assets/field-notes/photo-to-3d-camera-move/shape.webp)
**Shape.** About 2.2 million tiny triangles.

1. ![The scene in full color, with brick, flowers, wood floor and the baby holding the spoon.](https://amplifylabsai.com/assets/field-notes/photo-to-3d-camera-move/painted.webp)
**Paint.** The color comes from real photos.

1. ![The painted scene with a yellow outline of a camera and the line it travels, starting at the baby’s mouth.](https://amplifylabsai.com/assets/field-notes/photo-to-3d-camera-move/camera.webp)
**Fly.** The yellow line is the camera’s path.

## What we made up

This is a real moment with an invented camera, and a few other inventions:

- The flying yogurt drops were added. The yogurt on her face was all hers.

- The sides and back of her head are estimates. So are parts of the floor and rug.

- The sound is made by software.

- The set only works from the front. Swing the camera more than about 20 degrees around and you start to find the edges.

YouTube asks whether a video uses AI to show a realistic scene that didn’t happen. We answered yes on both.

## Test it on something it hasn’t seen

The useful lesson here has nothing to do with yogurt. If AI built something from your example, matching that example doesn’t tell you much. A sales forecast made from last year’s numbers ought to fit last year. Ask how it does on a month you held back.

For a photo, that means checking the model against a second picture taken from a different spot. Here’s a prompt to start with. You’ll need an AI agent that can run Blender on your computer.

### A prompt for moving a camera through your own photo

I want a short video where the camera moves through this photo as a real 3D scene, not a zoom or flat layers. First, list everything the camera will see that the photo doesn’t show. Ask me for other pictures of those things before you invent any. Build the scene at real size. Use something regular, like bricks, tiles or floorboards, to measure it. Hold back one picture taken from a different spot. Compare the model with my photo and with the picture you held back. Show me both side by side, and don’t animate until I approve. Then tell me how far the camera can move before the guesses show, and list everything you made up.

Try it with a room you can walk back into. It’s much easier to take one more picture than to argue with an AI about the back of a couch.

[Get One Minute AI](https://amplifylabsai.com/newsletter) for one practical way to use AI better each week.

AI assisted with this article and did the 3D work it describes. The scores, sizes and version history come from this one project’s records, December 23–25, 2026. The prompt is based on what we learned and hasn’t been tested on other photos. The sales forecast is a hypothetical example.
