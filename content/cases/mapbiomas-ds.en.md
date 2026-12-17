---
title: A white-label design system for MapBiomas
subtitle: I created MapBiomas’ design system from scratch, the base that let Meu MapBiomas ship in 3 months.
company: MapBiomas
type: White-label design system
domain: Environmental monitoring
year: 2025
role: Product Designer
team: 1 product designer (+1 junior designer at times) · 3 developers · 3 POs
timeline: 6 months
platform: Web
cover: /assets/mapbiomas-ds/featured.png
---

![The modules of MapBiomas’ design system](/assets/mapbiomas-ds/featured.png)
*The modules of MapBiomas’ design system*

## 01 · Context and stakes

In 2024, MapBiomas’ platform still used an old visual language: outdated components, inconsistencies across its sub-modules, and colors with contrast problems. The platform had grown fast, and the developers made the design decisions along the way, so the components they picked didn’t always fit the need.

MapBiomas keeps adding new modules with remote sensing data, and it wanted to let organizations build custom dashboards, which later became Meu MapBiomas. It needed a modern interface, with light and dark themes and new components that made the platform’s controls more intuitive. And it had to scale, so that every new module and sub-product could reuse the same base.

## 02 · The problem, reframed

Without a design system, every new module and sub-product started from zero: its own components, its own colors, its own way of solving the same controls. The platform grew less consistent with each module, and every launch meant redoing design and development work that already existed somewhere else.

So I designed the system to work as a white label: one shared base of tokens and components that every module and sub-product could reuse, while keeping its own identity.

## 03 · Research and discovery

I started with a concept: the ideal state of the new interface, based on the platform that already existed. From it, I mapped the tokens and components the system would need. Looking at the old platform, I saw that each sub-module (land use, fire, and others) used different components for actions that should work the same way. Each team picked its own, with no shared criteria, so every sub-module looked like a separate product instead of part of the same platform.

![Early exploration of the new interface, before the components were refined](/assets/mapbiomas-ds/exploration.png)
*Early exploration, before the components were refined*

## 04 · The key decision

The most important decision was the color system, because it set the white-label logic of the whole design system. We defined 27 color tokens, each with a light and a dark version, plus a color for each data module that existed at the time. The developers were key in mapping and defining the tokens.

Color carries extra weight at MapBiomas: each map has its own color system, defined by the institutes that provide the data. So charts, legends and other components couldn’t assume a fixed palette. They had to stay flexible and work with color systems that weren’t defined in advance.

When an institution applies its own identity, what changes is mostly the colors, the filters and how data is shown on the map. The rules stay the same: the primary color is always used on icons, the secondary color always on the border of the settings card, and so on. That keeps every version consistent.

![The same module in the light and dark themes](/assets/mapbiomas-ds/light-dark.png)
*The same module in the light and dark themes: each color token has a version for each theme*

## 05 · The solution

The system has two layers:

1. **Foundations:** 59 tokens: 27 for color, 13 for spacing, 8 for typography, 6 for corner radius, 3 for shadows and 2 for borders.
2. **Modules:** the interface is divided into 8 large modules, groups of components such as settings, statistics and legends, built from 24 components.


I designed everything from scratch in Figma and delivered it to the team in packages, so development could start before the whole system was done. The foundations came first. Then came the modules, each delivered with its own components: the settings module with the settings controls, the statistics module with charts, tables and the like. I sorted the components by use, so the ones that recurred most across the designs were built first.

<video autoplay loop muted playsinline poster="/assets/mapbiomas-ds/platform-poster.jpg" aria-label="The MapBiomas platform in use, with the design system’s modules and components"><source src="/assets/mapbiomas-ds/platform.webm" type="video/webm"><source src="/assets/mapbiomas-ds/platform.mp4" type="video/mp4"></video>

*The modules and components at work on the platform*

## 06 · Impact

| Tokens | Components | Meu MapBiomas, zero to production |
| --- | --- | --- |
| 59 | 24 | 3 months |

With the base of the design system ready, Meu MapBiomas went from zero to production in 3 months. Any institution can use it with its own visual identity. Meu MapBiomas is the first sub-product built on it: [read the full case](/mapbiomas).

## 07 · Reflection

It was a very short project, so at the start I spent more time on basic definitions for the interface as a whole, and then on the foundations. That left me less time for the components, and documenting all of them on my own in time was hard. Today, AI has made that process much faster and more organized.

What I would keep is the close collaboration with the developers to map and define the tokens: it was key to the design system’s success.
