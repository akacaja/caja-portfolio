# Cajá — Portfolio (Next.js + Notion)

Portfolio site for [Carolina Cajazeira (Cajá)](https://caja.work), Senior Product Designer.
Built with Next.js 14 (App Router) + TypeScript + Tailwind, with Notion as headless CMS.

## Quick start

```bash
# 1. install deps
npm install

# 2. configure env
cp .env.example .env.local
# Then fill in NOTION_API_KEY (see SETUP_NOTION.md)

# 3. dev
npm run dev          # → http://localhost:3000

# 4. build
npm run build && npm start
```

## Architecture

| Path                          | Role                                                |
| ----------------------------- | --------------------------------------------------- |
| `src/app/`                    | App Router — routes (PT default, `/en/*` for EN)    |
| `src/app/{og,feed.xml}/`      | Dynamic OG image + RSS feed                         |
| `src/app/sitemap.ts, robots`  | Auto-generated sitemap + robots.txt                 |
| `src/components/`             | Header, Footer, Lightbox, NotionBlocks, Views, etc. |
| `src/lib/notion.ts`           | Notion client + typed helpers per database          |
| `src/lib/i18n.ts`             | PT/EN dictionaries + locale routing helpers         |
| `src/lib/site.ts`             | Site constants (email, social, experience, hobbies) |
| `src/app/globals.css`         | Design tokens + component styles                    |

## Content

The 3 Notion databases (Projects, Writing, Lab) drive every list/case page.
See **SETUP_NOTION.md** for schema and **CONTENT_GUIDE.md** for authoring tips.

## Deploy

See **DEPLOY.md**. Recommended: Vercel + custom domain `caja.work`.

## Conventions

- ISR via `export const revalidate = 60` on every server page.
- All lists filter `Published = true`.
- Locales: `/path` is PT, `/en/path` is EN. Linking helpers in `lib/i18n.ts`.
- Images: prefer `next/image`; remote hostnames whitelisted in `next.config.mjs`.
- No dark mode by design — palette is fixed off-white + ink.
