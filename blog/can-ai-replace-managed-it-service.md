<!-- discovery:md -->
---
title: "Can AI Replace a $1,000-a-Month IT Service?"
url: https://amplifylabsai.com/blog/can-ai-replace-managed-it-service
description: "I use AI for everyday IT support on my own computers. Here's how it diagnosed a broken Mac feature, and how I'd start testing it in a small business."
---

[← All insights](https://amplifylabsai.com/blog/) Field Notes / Practical IT Support / December 31, 2026

# Can AI Replace a $1,000-a-Month IT Service?

I use AI for everyday IT support on my own computers. Here's how it diagnosed a broken Mac feature, and how I'd start testing it in a small business.

By David Silva Smith · Amplify Labs AI · December 31, 2026

A restaurant owner asked me on X whether AI could manage the UniFi network consoles at his five restaurants and replace a $1,000-a-month IT service. Would it watch the networks on its own, or only help when he asked?

I'd start by trying it on routine IT problems. I already use AI for IT support on my own computers, but I haven't tested this on his restaurants or a UniFi monitoring setup.

On December 28, Command-Space stopped opening Spotlight on my M3 MacBook Air. My AI assistant investigated.

## What it did

I use an [Omarchy](https://omarchy.org/) Linux computer with the frontier AI models on it. When I want IT help, one of them connects to my Mac over SSH and works on it. The initial setup took some effort. Now I can just tell my Dot (my AI assistant) that I want something changed or configured on my M3 Mac, and it does the work.

For Spotlight, the assistant didn't start by changing things. It looked first.

- **The search index was healthy.** Indexing was on, and test searches found the apps it looked for. So the data was fine and the problem was elsewhere.

- **The search window's own process was the stuck part.** My Mac's search screen is drawn by a separate background process that hadn't restarted since I logged in.

- **It performed a targeted restart of the stuck process.** macOS started a fresh copy on its own. The assistant verified that the new process was running, opened the search interface and confirmed the Search control was visible. Test searches still worked.

It didn't need to rebuild the index, reboot, install updates or change privacy and security settings. When one shortcut for restarting the service was blocked by macOS's own protection, it left the protection alone and chose the narrower route.

Then I went back to work on the Mac, so the assistant stopped. Its report says the repair worked at the system level but that it did **not** re-test the actual Command-Space keypress, because it didn't want to interrupt me. I appreciated that: the system-level repair was verified, but the everyday shortcut still needed its final check.

![Two rows of four steps. Top row, tested on one Mac: owner asks, authorized Linux workstation and AI, the Mac, evidence check. Bottom row, proposed and not tested on any restaurant: UniFi view-only access, scheduled read-only checks, alerts, gated changes with rollback.](https://amplifylabsai.com/assets/field-notes/can-ai-replace-managed-it-service/it-support-ladder.svg)
Conceptual diagram, not a screenshot or live dashboard. The top row describes the on-demand Mac work I've done. The bottom row is a proposal I have not tested.

## Other things I've asked it to do

This isn't the first Mac repair. In earlier experiments the assistant:

- found that a Mac's image previews were failing because the images were cloud-only placeholders, recovered local copies, and checked that 15 images decoded and showed thumbnails. [More on that experiment](https://amplifylabsai.com/research/cross-device-computing).

- did a storage cleanup, where I reported about 57 GiB recovered and confirmed the services I cared about were still running. That wasn't a test of every app on the machine.

I also use it for settings changes and for clicking through a Mac's screens with AppleScript when there's no better command. I also ask it to troubleshoot slow apps and free up storage.

## What this does and doesn't say about your IT bill

$1,000 a month is $12,000 a year. That's simple arithmetic from the number the restaurant owner gave, not a saving. I don't know what his IT service includes: on-site visits, a phone line during dinner service, hardware, security, compliance, someone who answers at 9 p.m. on a Saturday. A comparison only works after you know that.

**What I've tested:** one person, one Mac I own, small repairs I asked for, with the assistant checking its work.

**What I haven't tested:** UniFi consoles. Five locations. Staff who depend on the network during service. Payment systems. An unattended assistant watching a network around the clock. A real outage.

On his question about proactive versus on-demand: what I do is on-demand. Watching a network and alerting someone is a different job, and I'd treat it as a separate step.

## If I were trying this for restaurants

I'd climb a ladder and stop whenever a rung doesn't hold up.

1. **On-demand, small, reversible.** Pick one low-risk problem on one device and have the assistant diagnose it and explain what it found. Approve the one change you're comfortable with.

1. **Inspect and verify.** Every repair ends with what was checked and what couldn't be. "I couldn't test X" counts as a good answer.

1. **Read-only monitoring and alerts.** Give it a view-only account, no permission to change settings. Have it report what it sees on a schedule and tell you or your IT provider when something looks wrong. I haven't tried this part. It needs its own test: how often does it raise a false alarm, and does it catch the problems your provider catches?

1. **Gated changes with a rollback.** Before any configuration change, require a saved backup of the current settings, a clear description of the change, your approval, and a way to undo it.

1. **Keep a human for the high-stakes work.** A network down during service, a security incident, payment systems, internet-provider problems, and anything that needs someone on site should still go to a professional.

## A safe prompt to start with

Use this on one non-critical computer you own. Replace the bracketed part.

>
I need help with a problem on one computer I own: [describe what's wrong and when it started]. Work in three steps. 1) Read-only first: identify the computer and software version, then check the settings, logs and processes related to the problem. Tell me what you found, what you think is causing it, and what evidence supports that. Change nothing. 2) Propose the smallest change that could fix it, what it affects, how to undo it, and how we'll know it worked. Wait for my OK. 3) After I approve, make only that change, then check the result. Tell me what you verified and what you couldn't verify. Don't reboot, delete files, install software, change security, privacy or permission settings, or enter passwords unless I approve each one. If you hit a login or permission prompt, stop and tell me.

## A test you can do this week

Pull the last 20 tickets from your IT provider, or the last 20 times something technical went wrong. For each, ask: could this have been diagnosed read-only? Was the fix small and reversible? Could someone confirm it worked? The ones that meet all three are candidates for an AI assistant. The ones that don't are why you keep a professional.

That list tells you more about your own bill than any claim from me or any vendor.

---

**Want more practical AI experiments like this?** [Subscribe to One Minute AI](https://amplifylabsai.com/newsletter). We share lessons from systems we're actually building and operating. If you're weighing AI for an operations problem like this at a business of your own, [tell us what you're trying to solve](https://amplifylabsai.com/contact). Related: [Cross-device computer use](https://amplifylabsai.com/research/cross-device-computing).

*Disclosure: AI-assisted article from the author's firsthand account and a verified repair report dated December 28, 2026. Image and storage results are from the linked cross-device research.*

 Companion & Context

### AI doing real computer work

- [Cross-device computer use research](https://amplifylabsai.com/research/cross-device-computing)

- [My autonomous engineering setup (a separate workflow)](https://amplifylabsai.com/blog/how-i-run-my-autonomous-ai-engineering-team)

- [Avoiding a surprise API bill](https://amplifylabsai.com/blog/prevent-surprise-api-bills)

- [One Minute AI](https://amplifylabsai.com/newsletter)

[All insights →](https://amplifylabsai.com/blog/)
