# CONTENT_GUIDE.md

How to write content that renders well on the site.

## Adding a new case study

1. Open the **Projects** database in Notion.
2. **+ New** → fill these properties:
   - **Title** — case name
   - **Slug** — URL-safe (e.g. `wave-onboarding`)
   - **Summary** — one line; first segment before `·` is the card metric
   - **Client**, **Role**, **Year**, **Tags**
   - **Cover** — landscape image, ideally 1600×1000+
   - **Brand color** — hex, used as card bg if cover fails
   - **Featured** ✓ to surface in homepage `#01`
   - **Published** ✓ to make it live
3. Inside the page, write the case body using the structure below.

### Recommended case structure

The body of the page is just Notion blocks — write naturally. We strongly suggest these section headings (H2) so cases stay consistent:

```
H2  Overview
    paragraph(s) introducing context, problem, contribution

H2  Process
    timeline of phases with images

H2  Solution
    full-width images + captions

H2  Outcomes
    a paragraph or two with the impact

H2  Reflections   (optional)
    what you'd do differently
```

### Blocks that render well

- Paragraphs, H1/H2/H3
- Bulleted + numbered lists
- Quotes (rendered as left-border blockquote)
- Images with captions (caption shows below)
- Code blocks
- Dividers

### Blocks that **don't** render

To keep the design tight, the renderer ignores: toggles, columns, child databases, embeds, and synced blocks. If you need any of these, ask before adding — we can extend `NotionBlocks.tsx`.

## Adding an article

1. Open the **Writing** database → **+ New**.
2. Fill: Title, Slug, Summary, Tag, Reading time (e.g. `5 min`), Thumbnail, Published at.
3. Mark **Published** ✓ when ready.
4. Body uses the same blocks as cases. Article width is narrower (720px) and tuned for reading.

The "Continue reading" section at the end auto-picks 2 other published articles.

## Adding a Lab entry

1. Open the **Lab** database → **+ New**.
2. Fill: Title, Slug, Summary, Tag, Cover, optionally External link, Order.
3. **Published** ✓.

The lab listing is 1 row per entry. Click opens a lightbox; if **External link** is set, the lightbox shows an "Open ↗" CTA.

## Image sizes (rule-of-thumb)

| Where         | Aspect ratio | Min size      |
| ------------- | ------------ | ------------- |
| Project cover | 4 : 3        | 1600 × 1200   |
| Article thumb | 3 : 2        | 960 × 640     |
| Lab cover     | 16 : 10      | 1600 × 1000   |
| Inline figure | any          | 1600 px wide  |

`next/image` re-encodes & optimizes on demand. Don't worry about exact pixel dims; just give it enough resolution.

## Bilingual content

Right now the site uses **one Notion entry per piece** and renders the same body in both PT and EN. If you want truly translated bodies:

- Quick: keep a single page, write in PT, add an **English** toggle (H2) inside the body.
- Proper: add a `Locale` select to each DB, duplicate pages, and update `getProjects/getWriting/getLab` in `src/lib/notion.ts` to filter by current locale. The plumbing is small but ask before doing it.

## Style guidelines

- **Titles**: short, declarative. Pretend the reader has 8 seconds.
- **Summaries**: 1 line, ~100 chars. Lead with the outcome, not the process.
- **No filler**: every paragraph earns its place. The design has whitespace baked in — empty sections look intentional.

## Triggering a refresh

Pages revalidate every 60s automatically. To force a refresh after publishing:

- Visit the page once — first visitor pays the regen cost.
- Or push an empty git commit to retrigger build.
