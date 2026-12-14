# SETUP_NOTION.md

This portfolio reads content from 3 Notion databases. You need:

1. A Notion **internal integration** with read access.
2. The integration **shared** with each database (top-right ⋯ → Connections).
3. The 3 database IDs (the 32-char hex in the URL of each DB).

## 1. Create the integration

1. Go to <https://www.notion.so/my-integrations> → **New integration**.
2. Name it "Cajá portfolio". Workspace: yours. Type: **Internal**.
3. Capabilities: Read content. Save → copy the **Internal Integration Secret**.
4. Paste into `.env.local` as `NOTION_API_KEY`.

## 2. Share each DB with the integration

Open each database page → top-right `…` menu → **Connections** → add your integration.

If you skip this, the API returns 404 for that DB.

## 3. Database IDs

The IDs in `.env.example` are the ones from the brief:

```env
NOTION_PROJECTS_DB_ID=350642ca84f080b1b346dbd8d73f39ad
NOTION_WRITING_DB_ID=350642ca84f08096af1fff6ad81076e6
NOTION_LAB_DB_ID=350642ca84f0801288e7d2c9bbc24663
```

If your IDs differ, grab them from the URL: `notion.so/<workspace>/<DB_ID>?v=<view>`.

## 4. Schemas

Property names are **case-sensitive** and must match exactly. Add as many extra properties as you want — the app ignores anything it doesn't recognize.

### Database: Projects (`/work/[slug]`)

| Property      | Type         | Notes |
| ------------- | ------------ | --- |
| Title         | title        | Project name |
| Summary       | rich text    | Used as `description` and the metric line on the card |
| Client        | rich text    | |
| Role          | rich text    | E.g. "Lead designer" |
| Year          | number       | E.g. 2024 |
| Tags          | multi-select | |
| Cover         | files & media| First file is used as card thumbnail + OG image |
| Brand color   | rich text    | Hex like `#FF5733` — used as card bg fallback |
| Slug          | rich text    | URL: `/work/<slug>` — keep it lowercase + dashes |
| Published     | checkbox     | **Only `true` items render.** |
| Featured      | checkbox     | Featured items appear first; rest sorted by Year desc |

### Database: Writing (`/writing/[slug]`)

| Property     | Type      | Notes |
| ------------ | --------- | --- |
| Title        | title     | |
| Summary      | rich text | One-line description |
| Slug         | rich text | URL: `/writing/<slug>` |
| Tag          | select    | E.g. "Process", "Systems" |
| Reading time | rich text | E.g. "5 min" |
| Thumbnail    | files     | Card thumbnail (120×80 in lists) |
| Published    | checkbox  | Required `true` |
| Featured     | checkbox  | Featured first |
| Order        | number    | Manual override; lower = earlier |
| Published at | date      | Used for date display + RSS |

### Database: Lab (`/lab`)

| Property      | Type      | Notes |
| ------------- | --------- | --- |
| Title         | title     | |
| Summary       | rich text | |
| Slug          | rich text | Used in fragment links |
| Tag           | select    | |
| Cover         | files     | |
| External link | url       | If set, the lightbox CTA opens this |
| Published     | checkbox  | Required `true` |
| Order         | number    | Lower = earlier |

## 5. Verify

Run `npm run dev`, open <http://localhost:3000>, and check:

- Homepage `#01 Selected work` lists Published projects.
- Any project's `/work/<slug>` page renders its body.
- `/writing` shows Published articles.
- `/lab` shows Published lab entries.

If a list is empty, the page shows a friendly empty-state message.

## 6. Cache & revalidation

Pages use ISR with `revalidate: 60`. Edits in Notion appear after at most 60s.
For instant updates after publishing, hit any page and it'll regenerate.

If you want to force a deploy after content changes, push an empty commit:

```bash
git commit --allow-empty -m "content: refresh" && git push
```
