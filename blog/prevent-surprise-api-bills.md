<!-- discovery:md -->
---
title: "Heard the AI billing horror stories? Here's how to avoid a surprise API bill."
url: https://amplifylabsai.com/blog/prevent-surprise-api-bills
description: "We audited eleven Google Cloud projects with AI, found billing disabled on all eleven, and learned how to distinguish budget alerts from real spending caps."
---

[← Agent authority & access](https://amplifylabsai.com/blog/#agent-authority) Field Notes / API Spending Safeguards / December 26, 2026

# Heard the AI billing horror stories? Here's how to avoid a surprise API bill.

We audited eleven Google Cloud projects with AI, found billing disabled on all eleven, and learned how to distinguish budget alerts from real spending caps.

By David Silva Smith · Amplify Labs AI · December 26, 2026

A surprise five-figure API bill is enough to make anyone think twice about giving an AI agent access to their cloud accounts. I'd seen someone describe one online and wondered about my own setup.

I use AI to manage an increasing amount of my technology infrastructure. It pulls data from Google Analytics, YouTube, Gmail and other services. I'd just connected Google Search Console. What would happen if a job got stuck in a loop and made a huge number of API requests?

Instead of worrying about it, I asked my AI assistant to put a $5 spending cap on any API that could run up a bill. It decided to start with an audit.

We checked eleven Google Cloud projects and didn't need to set a single cap. Here's what we learned and how you can have your AI check your own setup.

## An audit instead of eleven new budgets

The assistant started by looking up which Google APIs charge for usage, which ones are free with quotas, and which ones actually support spending caps.

Then we installed Google's official command-line tool, `gcloud`. I signed in to my Google account, and the assistant gave me a few commands to run. No guessing from screenshots or asking another AI to estimate our bill. We were reading the account directly.

The project list was longer than the two projects we had initially checked. There were eleven, so we expanded the audit to all eleven.

We checked the billing status of every project, including the ones connected to website analytics, YouTube and Gemini.

Every one returned the same result: `billingEnabled: False`.

![Audit result: 11 of 11 Google Cloud projects had billing disabled; zero projects enabled billing.](https://amplifylabsai.com/assets/field-notes/prevent-surprise-api-bills/billing-audit.svg)
Actual aggregate from the December 26, 2026 CLI audit. The graphic is an illustration of the results, not a Google Cloud screenshot. No billing settings were changed.

The assistant pointed out something important: I didn't need a $5 cap on projects that weren't billing me in the first place. Enabling billing just to create the caps would have introduced a risk that didn't currently exist.

Those eleven projects had no active Cloud billing at the time of our check. The free APIs I use for reporting can continue to work without turning it on.

This doesn't establish what I might have spent if billing had been enabled. We didn't simulate a runaway job or deliberately generate charges. We also didn't audit other AI companies or my Google subscriptions. We did verify something useful about the actual configuration of my account.

## There are three different kinds of limits

It's easy to assume an API limit is a limit on how much money you can spend. That's not necessarily how these controls work.

 | Control | What it does | **API quota** | Restricts request volume or a unit of usage. Exceeding it can make requests fail. It isn't necessarily a limit on dollars. | **Budget alert** | Sends a warning when spending reaches a threshold. The service can continue charging. | **Enforced spending cap** | Where the provider offers one, pauses eligible usage after a spending threshold is reached. Check enforcement delays, in-flight requests and fixed charges. |
Some APIs, such as [Google Search Console](https://developers.google.com/webmaster-tools/pricing), are free and enforce usage limits. For my purposes, a request quota is fine. I'm not purchasing inference every time I ask how many people visited a website.

Google also has actual [spend cap budgets](https://docs.cloud.google.com/billing/docs/how-to/budgets-spend-caps) for certain services, including Gemini API, Vertex AI (now Gemini Enterprise Agent Platform), Cloud Run and Cloud Functions. These apply to one service in one project, not the entire account. Requests already in flight can still finish and incur charges, while persistent resources can continue costing money.

A standard [budget alert](https://docs.cloud.google.com/billing/docs/how-to/budgets) is not the same thing. If you tell an agent to create a $5 budget and stop there, you might have created a $5 email notification rather than a $5 spending limit.

There are also costs outside the project, such as subscriptions, third-party model APIs, and the compute or storage used by an automation. Audit those separately.

## Have AI do the audit

Here's what I'd ask an AI assistant to do before giving it a new API key or connecting it to an account:

>
Audit my API and cloud spending exposure. Start with a read-only inventory of all projects and services I own. Check whether billing is enabled, identify services that can generate charges, list existing budgets, quotas and enforced spending caps, and show me recent costs where available. Verify each finding against the provider's API or console and current official documentation. Do not enable billing, buy anything, change permissions, create keys, or make other configuration changes without my approval. Recommend the smallest safeguards that address the actual risk. Distinguish notifications from controls that really stop usage. Never expose credentials in the report.

If you use Google Cloud, here's one small part of that audit you can run yourself from an already authenticated Cloud Shell or local Google Cloud CLI:

```
for p in $(gcloud projects list --format="value(projectId)"); do
  printf "%s: " "$p"
  gcloud billing projects describe "$p" \
    --format="value(billingEnabled)" || echo "UNKNOWN — investigate"
done

```

A false result means billing is disabled for that project at the time of the query. A true result is not evidence of an excessive bill; it's a signal to inspect the enabled services, actual usage, budgets and any supported caps. An error or missing project is not a clean bill of health. See [Google's Cloud CLI documentation](https://docs.cloud.google.com/sdk/docs/install-sdk/).

For a paid API that you actually need, I'd go further: limit the credentials to the intended job, choose the smallest practical quota, set an enforceable spending cap where offered, monitor usage and make sure repeated failures stop rather than retry indefinitely. Before you enable billing, know exactly how to stop the workload. Recheck the configuration when it changes.

## Put AI in charge of the work, not the risk tolerance

We spend a lot of time thinking about what AI should have access to. I increasingly care about how much responsibility it can take once it has that access.

I didn't want a tutorial about Google Cloud billing. I wanted someone to look at my actual setup, figure out whether I needed to worry and tell me what to do. The assistant researched the rules, prepared the commands, interpreted real provider output, and recorded which projects it had checked. I handled the sign-in and ran the commands on my computer.

There's still a role for me. I decide how much money I am willing to risk and which changes the agent is allowed to make. I don't need to memorize each cloud provider's billing interface to make those decisions.

In this case the best safeguard was to leave a working configuration alone.

That's the kind of judgment I want from an AI system: not just following a request literally, but checking whether the requested change is actually necessary.

---

**Want more practical AI experiments like this?** [Subscribe to One Minute AI](https://amplifylabsai.com/newsletter). We share useful lessons from systems we're actually building and operating. Related: [I gave my AI agent a credit card](https://amplifylabsai.com/blog/ai-agent-credit-card).

*Disclosure: AI-assisted article from the author's firsthand account and owner-supplied CLI results on December 26, 2026. Provider documentation was checked during the audit. This is one account snapshot, not a promise of permanent cost protection or an assessment of another provider's billing. The initial five-figure-bill story was not independently verified.*

 Companion & Context

### Giving AI bounded authority

- [I gave my AI agent a credit card](https://amplifylabsai.com/blog/ai-agent-credit-card)

- [Teaching AI to know when not to act](https://amplifylabsai.com/blog/ai-autonomy-permission-boundaries)

- [One Minute AI](https://amplifylabsai.com/newsletter)

[All insights →](https://amplifylabsai.com/blog/)
