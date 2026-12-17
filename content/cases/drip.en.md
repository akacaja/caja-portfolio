---
title: From paperwork to self-serve
subtitle: I redesigned Questrade's dividend reinvestment enrollment to work online, cutting a two-day process to 8 seconds.
company: Questrade
type: Process automation
domain: Fintech
year: 2025
role: Product Designer · Design lead
team: 3 PMs · 5 engineers
timeline: 3 months
platform: Web
cover: /assets/drip/drip-page.png
---

![Dividend reinvestments page in Questrade's web portal, with an Enrol button](/assets/drip/drip-page.png)
*Final enrollment screen*

## 01 · Context and stakes

DRIP lets clients turn their dividends into more shares, automatically. At Questrade, enrolling meant filling out a PDF, picking 1 of 180 document types to upload it, and waiting up to 2 business days.

Behind that wait, operations reviewed each request by hand: about 6 hours of work every day, plus 2 hours a day for client support agents. Competing investing apps, like Wealthsimple and Robinhood, already let clients enroll online, in minutes.

The project served two company OKRs: a better client experience and lower operating costs. I designed against two criteria:

- Clients enroll on their own, in seconds, with no manual approval.
- Remove the daily hours DRIP cost the team: 6 in Brokerage Operations and 2 in client support.

## 02 · The problem, reframed

The obvious fix was to put the PDF online and keep the approval queue.

But when I mapped the journey end to end, from the client's 7 steps to the operations work behind them, the analysis wasn't the bottleneck. The wait came from the request queue and manual rework in spreadsheets.

![The old DRIP enrollment journey: 7 client steps, with a wait of up to 2 business days while operations reviews each form by hand, retypes stocks into Excel, consolidates per account and sends it to a third party](/assets/drip/journey-EN.svg)
*The old enrollment journey, and where the 2 days went*

So the question changed from how to speed up approval to how to remove it. DRIP had no interface on the platform yet, and our design guideline was to start from the ideal experience. So the new API requirements came from the flow I designed, not from the legacy process.

From a client on Reddit:

> "It does not make any sense for me to submit a form every time I buy a security in this account."

## 03 · Research and discovery

On Reddit, clients called enrollment "archaic", and some gave up adding new assets because of the effort. So I ran an unmoderated usability test with 20 investors.

As expected, most wanted enrolling to be simple: 60% wanted everything selected from the start. But they also wanted a say in what came next: 70% preferred to choose which new stocks join DRIP.

That turned enrollment into ongoing control. It required a single source of truth per asset and per user, which the legacy system didn't have.

![Usability test with 20 investors: 60% wanted everything selected by default and 40% preferred to choose; 30% wanted new stocks auto-enrolled and 70% preferred to choose](/assets/drip/usability-test-EN.svg)
*Usability test results*

## 04 · The key decision

![Enrollment with every eligible asset selected by default](/assets/drip/reinvest-all.png)
*Default: reinvest all*

![Customizing which assets stay in DRIP for one account](/assets/drip/reinvest-some.png)
*Option: choose per asset*

The test and the usage data agreed on the default: 60% of testers wanted everything selected, and 84% of enrolled clients already reinvested everything. But 70% wanted to choose which new stocks join.

Making per-asset choice the default would have added a decision to every enrollment, when the whole point was a simpler flow.

I made "reinvest all" the default, which also let us migrate legacy enrollments automatically, without exposing the old system's flaws. Clients can customize asset by asset after enrolling, and new stocks join automatically only for those who kept "all".

## 05 · The solution

![Dividend reinvestments page after enrolling](/assets/drip/drip-enrolled.png)
*Final enrollment screen*

![Enrollment flow: open the page, select Enrol, accept the terms](/assets/drip/drip-enrollment-flow.png)
*Enrollment flow*

Three steps: open the page, select Enrol, accept the terms. Every eligible asset is enrolled by default, with no PDF and no approval. The page only shows eligible accounts and assets, so clients never pick something that can't be enrolled.

### Managing enrollment over time

Enrollment used to be a one-time form, and "all assets" only covered what a client held that day. Now clients can see and change their enrollment at any time, and new stocks join automatically when they chose to reinvest everything.

Customizing stays optional. Clients pick an account, select Customize, choose which assets stay in or out, and confirm.

![Managing enrollment: pick an account, select Customize, choose which assets stay in or out, and confirm](/assets/drip/drip-management-flow.png)
*Enrollment management flow*

## 06 · Impact

| Enrollment time | Eligible clients enrolled | Operations time freed |
| --- | --- | --- |
| 2d → 8s | 55% | ~6h/day |

Measured over the first 3 months after launch. Eligibility depended on account type, and by the end of those 3 months the whole client base could enroll. Enrollment time runs from selecting Enrol to confirmation.

## 07 · Reflection

### What I'd do next

Track support requests about DRIP, to see how much of the 2 daily hours in client support the new flow removed. Then bring enrollment to mobile. I've already designed the concept, following the app's guidelines: a cleaner, more direct flow for on-the-go use, with one toggle per account and customization in a single checklist.

![Mobile concept: enrollment and customization screens for the app](/assets/drip/drip-mobile-concept.png)
*Mobile concept, not shipped*

### What I'd keep

Write the requirements from the experience, not from the legacy flow. That one choice unlocked everything that came after.
