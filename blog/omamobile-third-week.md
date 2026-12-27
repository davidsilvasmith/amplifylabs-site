<!-- discovery:md -->
---
title: "Building a Phone With AI, Week 3 — Getting Closer to Everyday Use"
url: https://amplifylabsai.com/blog/omamobile-third-week
description: "Android apps on Linux, a measured battery baseline, recovery from a full power-off and six upstream contributions. Here is what changed in week three."
---

[← All insights](https://amplifylabsai.com/blog/) Field note / OmaMobile / December 26, 2026

# Building a Phone With AI, Week 3 — Getting Closer to Everyday Use

Android apps on Linux, a measured battery baseline, recovery from a full power-off and six upstream contributions. Here is what changed in week three.

By David Silva Smith · December 26, 2026

When I bought the Pixel 11 Pro XL earlier this month, I wiped Android and ended up staring at a black screen. I was excited just to get anything to appear on it. This week we ran Android apps on Linux, tested how the phone sleeps and wakes, measured actual battery drain off the charger, and proved that the AI engineers could undo a software update. Six of my contributions were also merged into the open-source OmaMobile project.

I'm building [OpenThumb](https://getopenthumb.com/) because I want a phone that I can change by talking to it. Before it can become that phone, I need a device that can do the ordinary things I do every day. This week we got measurably closer.

## What changed this week

- **Sleep and wake:** five observations of corrupted processor state after deep sleep led to a fix that passed all five targeted probes. The phone later slept for 30 minutes on the charger, woke up, and got back on Wi-Fi.

- **Battery:** 3 hours and 4 minutes awake with the screen on and Wi-Fi up, off the charger. Battery fell from 85% to 65%.

- **Recovery:** we rolled back the phone's boot software and restored the newer build; all 12 groups of user data and settings checked survived both changes. A full power-off later brought us back to a working home screen.

- **Android compatibility:** Settings and Calculator appeared on the physical display under Linux, and an Android file and setting survived a restart.

- **Upstream:** six contributions merged across four OmaMobile repositories, including Pixel 11 Pro XL Wi-Fi support and a safer reinstall check.

## A phone that can sleep and wake

On Tuesday night, we traced a series of application crashes after deep sleep to one processor register that our kernel did not preserve. At 10:28 p.m. the failure was reproducible. At 11:08 p.m. the corrected development build had passed all five tests. The engineers had found and applied an existing upstream Linux fix by Wei Wang, then tested it on the physical device.

The next day, it slept for 30 minutes while plugged in and reconnected to Wi-Fi. Neither experiment proves overnight battery life. I've written up the [40-minute debugging case study](https://amplifylabsai.com/blog/ai-engineers-linux-sleep-bug) separately because the way the AI engineers approached this problem deserves its own article.

## What we measured with the cable out

On Saturday the phone collected 576 readings over roughly nine hours and 37 minutes. There were two stretches with the cable disconnected. During the longer one, the screen stayed on for **3 hours and 4 minutes** and the battery went from **85% to 65%**. Wi-Fi was up at every unplugged reading.

That's about 6.5 percentage points of battery per hour under those conditions. I'm particularly interested in what happens when the screen is off and the phone is in my pocket. We now have a baseline and a logger that can keep working across reboots, rather than trying to judge battery life from a number on the screen.

## Can the AI engineers undo an update?

I want the engineers to keep working on a physical phone while I'm asleep. If they break something at two in the morning and I have to get up and rescue the phone, everything waits for me.

At 2:18 Saturday morning the team logged a hands-free rehearsal. They went back one version of the boot software, checked the home screen, then put the newer version back. All 12 groups of user data and settings they checked survived both changes. Later that day the phone came back from a full power-off: the home screen was visible, Wi-Fi was up, and the battery logger had started itself again. The cold power-off and the warm rollback were separate tests. There are still additional boot reliability checks to complete.

## Android apps on a Linux phone

We used Waydroid, which runs Android apps inside Linux. On Christmas Day the engineers saved a file in Android's Documents folder, changed an Android setting, and restarted the phone. Both were still there. They launched Calculator and checked Android could reach the internet.

On Saturday a camera pointed at the Pixel confirmed that Android Settings and Calculator actually appeared on the display. The team also checked the Linux home screen before and after. That camera has become one of my favorite pieces of the setup. A program can report that it launched successfully while I'm sitting there looking at a blank screen.

Calculator isn't a reason to buy a new phone. But running these first Android apps gives us a way to test whether people can keep the apps they rely on while changing how their phone works. We have not tested broad third-party app compatibility yet.

## Six changes made it into OmaMobile

The one I'm most excited about landed on Christmas Day. The maintainers merged [support for the Wi-Fi chip in the Pixel 11 Pro XL](https://github.com/omamobile/linux-omamobile/pull/481). We'd already been using Wi-Fi on our development phone. Now the change is part of the shared kernel source.

The other five covered [Quick Settings](https://github.com/omamobile/omamobile/pull/1527), [getting out of the camera app when it can't find a camera](https://github.com/omamobile/omacam/pull/7), [factory image download behavior](https://github.com/omamobile/omamobile-installer/pull/26), [an installer crash-handling test](https://github.com/omamobile/omamobile-installer/pull/27), and [a check that prevents certain unsafe reinstalls](https://github.com/omamobile/omamobile-installer/pull/30). These are merged changes, not all necessarily in a released installer or phone image.

Another contributor, Somnius, independently tested an upstream USB fix on a Pixel 8 Pro: [seven failures in 24 transfers before, and all 24 successful afterward](https://github.com/omamobile/linux-omamobile/pull/225#issuecomment-8103953007). That was the upstream fix alone, not the draft's sleep and reconnect changes. It is great to see work on different phones feeding back into the same project.

## What I saw on Tuesday morning

I recorded this on my living room floor on December 22, about 12 hours before the sleep fix. You can see me opening apps, browsing the web, pairing earbuds and trying to dictate a search. This is what the development phone looked like then, not a demo of all the progress since.

December 22, 2026 · 1 min 26 sec · [Watch on YouTube](https://www.youtube.com/watch?v=DQtD-ilAvjE)

At 9:57 a.m. the keyboard told me the dictation software wasn't running. By 4:08 p.m. the team had a computer playing a sentence through its speaker into the Pixel's microphone.

> Pixel audio check. Today is clear and sunny.

At low volume the phone got “Come here.” Turned up, it got this.

> I don’t know how many. Pixel audio chat. Today is clear and sadh.

Six of the eight target words matched. I'd have missed the five extra words at the beginning if I'd settled for the score. I want to repeat the test with my thumb on that same button and my own voice.

## What is still between me and carrying it every day?

I'm still using my iPhone. Calls, texts, mobile data, dependable audio and screen-off battery life are important outstanding tests. The two phones will have to coexist until the Pixel can handle what I actually need away from my computer.

What changed for me this week was what the AI engineers could accomplish with the phone sitting on my desk. They could modify its boot software, reproduce a hardware bug, check the real screen and restore the previous version. That is a bigger deal than any single feature. The same engineering approach could help a small team tackle difficult projects that used to require a much larger one.

[Have an engineering problem your team wants to tackle with AI? Let's talk about it.](https://amplifylabsai.com/services) Or [follow OpenThumb](https://getopenthumb.com/) if you're interested in the phone itself.

AI-assisted field note based on recorded hardware tests and publicly linked upstream contributions. Development results, not a shipping-device benchmark.

 Prototype status

### Not a finished phone.

The Pixel runs Linux and can open Android apps. Calls, texts and mobile data are still in development.

### Continue reading

- [40-minute sleep bug case study →](https://amplifylabsai.com/blog/ai-engineers-linux-sleep-bug)

- [Week 2 →](https://amplifylabsai.com/blog/omamobile-second-week)

- [Week 1 →](https://amplifylabsai.com/blog/omamobile-first-week)

- [Pixel 11 Pro XL guide →](https://amplifylabsai.com/blog/omamobile-pixel-11-pro-xl)

- [Giving AI eyes →](https://amplifylabsai.com/blog/giving-ai-eyes)

- [Mobile research →](https://amplifylabsai.com/research/mobile-computing)

[All insights →](https://amplifylabsai.com/blog/)
