---
title: One navigation pattern for self-service tabs
subtitle: I designed the tab that brought tax slips to Questrade's app in time for tax season, and the pattern other tabs reused.
company: Questrade
type: Navigation pattern
domain: Fintech
year: 2025
role: Product Designer
team: 2 POs · 4 engineers · 1 UI designer · 1 content designer
timeline: 2 months
platform: iOS and Android
cover: /assets/documents/page-pattern-EN-poster.jpg
---

<video autoplay loop muted playsinline poster="/assets/documents/page-pattern-EN-poster.jpg" aria-label="The standard page structure, then how Documents, Reports and Move Money each fill its three blocks"><source src="/assets/documents/page-pattern-EN.webm" type="video/webm"><source src="/assets/documents/page-pattern-EN.mp4" type="video/mp4"></video>

*One structure, three self-service tabs*

## 01 · Context and stakes

Statements and tax slips lived only on Questrade's web portal, built for desktop. With Canadian tax season approaching, clients needed them in QuestMobile, the investment app.

Reports and Move Money, the app's other self-service areas, also had to come over from the web, where each page had been designed on its own.

I designed against two criteria:

- Tax slips in the app before January 2025, when the 2024 tax slips started coming out.
- A page structure the other self-service tabs could reuse.

## 02 · The problem, reframed

The obvious read was a port: rebuild each web page for a small screen.

But the self-service pages held different content of the same kind: things to do, things to check, and past records. That made one pattern possible, instead of one design per tab.

## 03 · Research and discovery

I used the web portal's Analytics to rank content by how often clients used it. The three self-service tabs added up to about 108,000 visits a month (December 2023): Reports 50,767, Move Money 31,272 and Documents 25,653. I also wrote usage scenarios and reviewed them with the PO.

Two findings shaped the design:

- Tax slips are downloaded by account, because Canadian tax filing is done account by account.
- For statements, the most common behavior was looking for one specific month.

![One page structure for every self-service tab: primary actions, snapshots and history, in that order, used by Documents, Reports and Move Money](/assets/documents/page-structure-EN.svg)
*One page structure for every self-service tab*

## 04 · The key decision

![Statements grouped by account on the web portal and by month in the app](/assets/documents/statements.png)
*From grouped by account on the web to grouped by month in the app*

On the web portal, statements and tax slips were both grouped by account. Keeping that in the app would have matched the rest of Questrade.

I grouped statements by month instead, and kept tax slips by account. Clients look for a statement by its month, so this saves them a search. The cost: the app no longer matches the web portal.

## 05 · The solution

I sorted the content of every self-service page into three blocks, always in the same order: primary actions, snapshots, and history. Blocking actions go first, and the rest follows how often clients use it on the web.

The structure started in Documents. Reports and Move Money, the app's other self-service tabs, now follow it too.

![The three self-service tabs in QuestMobile: Documents in high fidelity, Reports and Move Money as concepts](/assets/documents/self-service-tabs.png)
*The three self-service tabs: Documents in high fidelity, Reports and Move Money as concepts*

### Two releases

The full documents area wouldn't be ready before tax season, so the PM decided to ship tax slips first: the documents almost every client would need in the following weeks. I designed each phase as a complete experience, not a partial version of the next.

In phase 1, clients went straight to a tax slips page. Phase 2 came a month later and added statements: Documents became a hub where clients open either one, and the tax slips page stayed as they had learned it.

<video autoplay loop muted playsinline poster="/assets/documents/phase-1-poster.jpg" aria-label="Phase 1: the tax slips page"><source src="/assets/documents/phase-1.webm" type="video/webm"><source src="/assets/documents/phase-1.mp4" type="video/mp4"></video>

*Phase 1: straight to tax slips*

<video autoplay loop muted playsinline poster="/assets/documents/phase-2-poster.jpg" aria-label="Phase 2: the Documents hub with statements and tax slips"><source src="/assets/documents/phase-2.webm" type="video/webm"><source src="/assets/documents/phase-2.mp4" type="video/mp4"></video>

*Phase 2: the Documents hub, with statements and tax slips*

So Documents launched with only statements and tax slips. I had already designed the full vision, with uploads, forms and upload history, so the next features could fit into the same three blocks without a redesign.

![The Documents hub as designed: statements and tax slips in this project's scope, with upload, forms and upload history marked as future additions](/assets/documents/future-vision.png)
*The full vision, designed before launch*

## 06 · Impact

| Self-service tabs on the pattern | Releases | Between releases |
| --- | --- | --- |
| 3 of 3 | 2 | 1 month |

All three self-service tabs in the app, Documents, Reports and Move Money, now share one pattern. Tax slips shipped in the first release, and statements a month later. I don't have usage data from the launch.

## 07 · Reflection

### What I'd do next

I'd measure how many clients download tax slips in the app instead of the web, and how often clients look for and download statements, to check whether grouping them by month fits that rhythm.

### What I'd keep

Mapping what content the tabs had in common, instead of making one of them the source of truth and forcing the others to fit. That is what let one pattern work for three different tabs.
