---
title: Helping environmental teams monitor their land
subtitle: I led the design of Meu MapBiomas, which hit the year's goal: 100 organizations on the waitlist in 5 days.
company: MapBiomas
type: New product
domain: Environmental monitoring
year: 2026
role: Product Designer · Design lead
team: 2 PMs · 7 engineers · 3 geoprocessing specialists
timeline: 3 months
platform: Web
cover: /assets/mapbiomas/dashboard.png
---

![A monitoring dashboard in Meu MapBiomas](/assets/mapbiomas/dashboard.png)
*A monitoring dashboard in Meu MapBiomas*

## 01 · Context and stakes

MapBiomas has mapped land use across Brazil since 1985, and its data is public. But using it for a specific territory, like a protected area or a municipality, took a geoprocessing specialist to clip the territory, cross indicators, and build the analysis.

As the platform grew, so did the requests. Similar asks kept arriving by email, from specialists, journalists, students and others. Each one was logged in a spreadsheet and waited for a specialist to answer.

The goal for the year was 100 organizations on the waitlist. I designed against two criteria:

- A non-technical team builds its first dashboard without a specialist.
- The organization can review its dashboard and data before publishing, so it trusts what it shares.

## 02 · The problem, reframed

The specialists were overloaded with requests, and most of them were variations of the same questions. Each organization wanted the same kind of analysis, cut to its own territory, indicators and time period. Every cut depended on a specialist working through MapBiomas’ 7 petabytes of data.

Answering faster would shorten the queue, but every analysis would still go through a specialist. The queue also showed a pent-up demand: organizations wanted to run their own analyses, and to follow their territory over time and report on it regularly, without opening a new request each time.

So we reframed the problem around autonomy: putting the analysis in the hands of the people who use it to make decisions, which could also scale MapBiomas’ impact.

![The old flow: requests arrived by email, were logged in a spreadsheet and waited for a specialist to clip the territory and build the analysis; similar questions started the cycle again](/assets/mapbiomas/old-flow-EN.svg)
*How a custom analysis worked before Meu MapBiomas*

## 03 · Research and discovery

I ran a series of workshops with MapBiomas' specialists to map their pain points and their ideas for serving organizations better. The POs added requirements from user feedback forms.

The need for the platform was clear from the start, so the workshops focused on details: what specialists wished organizations could do without them, and where the people sending requests usually got stuck.

That meant the setup had to hide the geoprocessing behind a few plain decisions.

![Two sources, workshops with specialists and user feedback forms, shaped what the setup flow had to support](/assets/mapbiomas/research-EN.svg)
*What shaped the requirements*

## 04 · The key decision

<video autoplay loop muted playsinline poster="/assets/mapbiomas/create-territory-poster.jpg" aria-label="Creating a dashboard: choosing MapBiomas territories and uploading a territory file in the setup flow"><source src="/assets/mapbiomas/create-territory.webm" type="video/webm"><source src="/assets/mapbiomas/create-territory.mp4" type="video/mp4"></video>

*Creating a dashboard: the territory step*

<video autoplay loop muted playsinline poster="/assets/mapbiomas/edit-territory-poster.jpg" aria-label="Editing the territories of an existing dashboard in the same setup flow"><source src="/assets/mapbiomas/edit-territory.webm" type="video/webm"><source src="/assets/mapbiomas/edit-territory.mp4" type="video/mp4"></video>

*Editing it later, in the same flow*

Creating and editing a dashboard could each have had its own interface. But we had three months from zero to production, and the development team didn't have the capacity to build two completely different UIs.

Separate flows would have doubled the interface work and put the three-month launch at risk.

I designed one flow for both, giving up a flow made just for editing. It became the permanent solution: one mental model for users, one flow to maintain.

## 05 · The solution

<video autoplay loop muted playsinline poster="/assets/mapbiomas/setup-flow-poster.jpg" aria-label="Walkthrough of the setup flow: project details, branding, territory upload, themes, and data layers grouped and added to the legend"><source src="/assets/mapbiomas/setup-flow.webm" type="video/webm"><source src="/assets/mapbiomas/setup-flow.mp4" type="video/mp4"></video>

*Setup flow, one decision per step*

I split setup into one decision per step: the project's basic details, branding, territory, themes, and the data layers with their legend. Optional steps can be skipped, and users can go back at any time. I ordered the steps from the simplest to the hardest, and the live preview shows each choice right away, so users can adjust and fix things as they go.

### Real-time preview

Every choice of territory, layer or period shows up on screen right away, with real MapBiomas data. Users see what they're building, and trust the numbers, before they save.

To keep it fast, engineering and the geoprocessing specialists pre-processed the Google Earth Engine data.

<video autoplay loop muted playsinline poster="/assets/mapbiomas/live-preview-poster.jpg" aria-label="As fire-scar options and data layers are added in the form, they appear on the map and in the legend"><source src="/assets/mapbiomas/live-preview.webm" type="video/webm"><source src="/assets/mapbiomas/live-preview.mp4" type="video/mp4"></video>

*Real-time preview: the map responds to each choice in the form*

### Invite-only access

At launch, access was by invitation. I designed the admin panel where the MapBiomas team reviews the waitlist and releases invites following criteria set by the project's coordination. That's how organizations moved from the waitlist into the product, a few at a time.

The journey from invitation to first project crosses three touchpoints and two users: the MapBiomas admin in the admin panel, then the organization's representative, first by email and then in the onboarding.

![The invitation journey: in the admin panel, a MapBiomas admin reviews the waitlist, selects a group to invite and sends the invite with the access link; by email, outside MapBiomas, the representative receives the invite and creates an account; in the onboarding, they enter the organization's details and continue to project setup](/assets/mapbiomas/invite-journey-EN.svg)
*From invitation to first project*

## 06 · Impact

| Year's goal reached in | Waitlist in month one | Found in the launch demo |
| --- | --- | --- |
| 5 days | 200+ | 60,000 ha |

Admins released access to the waitlist gradually. Adopters include SOS Mata Atlântica, the Ministry of Environment, IPAM and OTCA. In a live demo at launch, Onçafari and MapBiomas overlaid a monitored jaguar's home range with land-use data and found about 60,000 hectares converted to soy since 2018.

> “Access to the platform expands Onçafari's ability to ask new questions and turn data into knowledge.”
> — Onçafari

## 07 · Reflection

### What I'd do next

If I came back to it, I'd start with the data: how many organizations from the waitlist set up a dashboard, and where they got stuck. I'd also talk to users directly. During the project, their feedback reached me only through forms and the POs.

### What I'd keep

Designing one flow for creating and editing, because of the deadline, ended up simplifying the product.
