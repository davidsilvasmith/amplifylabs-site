<!-- discovery:md -->
---
title: "Building a Phone With AI, Week 3 — From Five Failed Wake Tests to Five Passes"
url: https://amplifylabsai.com/blog/omamobile-third-week
description: "In 40 minutes our AI engineers took a deep sleep bug from five failures to five passes. By Saturday the Pixel had run for three hours unplugged, and OmaMobile had merged five of my changes."
---

[← All insights](https://amplifylabsai.com/blog/) Field note / OmaMobile / December 26, 2026

# Building a Phone With AI, Week 3 — From Five Failed Wake Tests to Five Passes

In 40 minutes our AI engineers took a deep sleep bug from five failures to five passes. By Saturday the Pixel had run for three hours unplugged, and OmaMobile had merged five of my changes.

By David Silva Smith · December 26, 2026

At 10:28 Tuesday night, my AI engineers had a test that failed five times out of five on my Pixel 11 Pro XL. At 11:08, the same check had passed five times in a row. In those 40 minutes they’d built a new version of the Linux kernel, installed it on the phone and put the phone back to sleep.

A couple of weeks ago I was excited to see anything on the screen. This week we were debugging what happens inside the processor while the screen is off.

By Saturday we’d also run Android apps on Linux, rolled the phone back to an earlier build and forward again without losing the settings we checked, and measured more than three hours of continuous time off the charger with the display on. The open-source OmaMobile project merged five of my contributions across four repositories.

## What broke when the phone went to sleep

We had three crash reports from tests run after the Pixel woke up. The engineers compared the reports and found the same clue in each one. The address the program was trying to use was tied to a value stored in a particular spot in the processor.

So they wrote a tiny program that put a known value there, sent the phone into deep sleep and checked what came back. They could reproduce the problem every time. That gave them a much faster way to test a fix than waiting for another application to crash.

They found an existing Linux fix by Wei Wang that saves and restores that value. They applied it to our build and ran the five tests again. This time the value came back intact every time.

The next day the Pixel spent **30 minutes in deep sleep**, woke up and got back on Wi-Fi. It was plugged in for that test. We needed a separate experiment to find out what happened on battery power.

## What we measured with the cable out

On Saturday the phone collected 576 readings over roughly nine hours and 37 minutes. There were two stretches with the cable disconnected. During the longer one, the screen stayed on for **3 hours and 4 minutes** and the battery went from **85% to 65%**. The Wi-Fi interface was up at every unplugged reading.

That gives us a baseline of about 6.5 percentage points per hour under those conditions. The experiment I want next is to leave it unplugged overnight with the screen off and see how much charge it has when I wake up.

## Can the AI engineers undo an update?

This matters to me because I want them to be able to keep working on a physical phone while I’m asleep. If they break something at two in the morning and I have to get up and plug the phone into a computer, the whole project waits for me.

At 2:18 Saturday morning the team logged a hands-free rehearsal. They went back one version of the boot software, checked the home screen, then put the newer version back. All 12 groups of user data and settings they checked survived both changes.

Later that day the Pixel came back from a full power-off. The home screen was visible, Wi-Fi was up and the battery logger had started itself again. That last detail means we can keep collecting measurements across restarts.

## Two operating systems on the same screen

We used Waydroid, which lets Android apps run inside Linux. On Christmas Day the engineers saved a file in Android’s Documents folder, changed an Android setting and restarted the phone. Both were still there. They launched Calculator and checked that Android could reach the internet.

On Saturday a camera pointed at the Pixel confirmed that Android Settings and Calculator actually appeared on the display. The team also checked the Linux home screen before and after. That camera has become one of my favorite pieces of the setup. A program can report that it launched successfully while I’m sitting there looking at a blank screen.

## Five changes made it into OmaMobile

The one I’m most excited about landed Christmas Day. The maintainers merged [support for the Wi-Fi chip in the Pixel 11 Pro XL](https://github.com/omamobile/linux-omamobile/pull/481). We’d already been using Wi-Fi on our development phone. Now other people building from the shared kernel can use that work too.

The other four covered [Quick Settings](https://github.com/omamobile/omamobile/pull/1527), [getting out of the camera app when it can’t find a camera](https://github.com/omamobile/omacam/pull/7), [factory image downloads](https://github.com/omamobile/omamobile-installer/pull/26) and [testing how the installer handles a crash](https://github.com/omamobile/omamobile-installer/pull/27).

## What I saw on Tuesday morning

I recorded this on my living room floor, about 12 hours before the sleep fix. You can see me opening apps, browsing the web, pairing earbuds and trying to dictate a search.

December 22, 2026 · 1 min 26 sec · [Watch on YouTube](https://www.youtube.com/watch?v=DQtD-ilAvjE)

At 9:57 a.m. the keyboard told me the dictation software wasn’t running. By 4:08 p.m. the team had a computer playing a sentence through its speaker into the Pixel’s microphone.

> Pixel audio check. Today is clear and sunny.

At low volume the phone got “Come here.” Turned up, it got this.

> I don’t know how many. Pixel audio chat. Today is clear and sadh.

Six of the eight target words matched. I’d have missed the five extra words at the beginning if I’d settled for the score. I want to repeat the test with my thumb on that same button and my own voice.

I’m building [OpenThumb](https://getopenthumb.com/) because I want to tell my phone how to change the way it works. To carry this one instead of my iPhone, I still need dependable calls, texts, mobile data and audio. This week I got a much better answer to a question I had when I started this project. How much of the work can AI engineers do on a phone sitting on my desk while I’m doing something else? They can now change the software that boots it, check the screen, and put the previous version back.

 Prototype status

### Not a finished phone.

The Pixel runs Linux and can open Android apps. Calls, texts and mobile data are still in development.

### Continue reading

- [Week 2 →](https://amplifylabsai.com/blog/omamobile-second-week)

- [Week 1 →](https://amplifylabsai.com/blog/omamobile-first-week)

- [Pixel 11 Pro XL guide →](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl)

- [Giving AI eyes →](https://amplifylabsai.com/blog/giving-ai-eyes)

- [Mobile research →](https://amplifylabsai.com/research/mobile-computing)

[All insights →](https://amplifylabsai.com/blog/)
