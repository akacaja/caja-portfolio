# DEPLOY.md

Recommended host: **Vercel**. The project uses ISR + Edge OG, both first-class on Vercel.

## 1. Push to GitHub

```bash
git init
git add -A
git commit -m "init"
gh repo create caja-portfolio --private --source=. --push
# or use the github web UI
```

## 2. Import to Vercel

1. <https://vercel.com/new> → pick the repo.
2. Framework: **Next.js** (auto-detected). Root: `./`.
3. Add Environment Variables:

   | Key                       | Value                                 |
   | ------------------------- | ------------------------------------- |
   | `NOTION_API_KEY`          | from Notion (see SETUP_NOTION.md)     |
   | `NOTION_PROJECTS_DB_ID`   | `350642ca84f080b1b346dbd8d73f39ad`    |
   | `NOTION_WRITING_DB_ID`    | `350642ca84f08096af1fff6ad81076e6`    |
   | `NOTION_LAB_DB_ID`        | `350642ca84f0801288e7d2c9bbc24663`    |
   | `NEXT_PUBLIC_SITE_URL`    | `https://caja.work`                   |

4. Deploy.

## 3. Connect domain `caja.work`

1. Vercel project → **Settings → Domains** → add `caja.work` and `www.caja.work`.
2. At your registrar (likely Namecheap/Registro.br), set DNS:
   - `caja.work` → **A** record `76.76.21.21` (Vercel)
   - `www` → **CNAME** `cname.vercel-dns.com`
3. Wait for SSL provisioning (a few minutes).

When the domain is live, set `NEXT_PUBLIC_SITE_URL=https://caja.work` (production env) and redeploy. The sitemap, RSS, and canonical URLs will pick it up.

## 4. Cache / revalidation

ISR is set to 60 seconds. After publishing in Notion, the next page load triggers a regeneration. To force it across the whole site:

- Push an empty commit, OR
- Vercel project → **Deployments** → ⋯ → **Redeploy**

If you need on-demand revalidation (webhook from Notion), add a route at `src/app/api/revalidate/route.ts` that calls `revalidatePath` — small extra task.

## 5. Performance checklist

- ✅ `next/image` for all remote images
- ✅ ISR (60s) for content pages
- ✅ Edge runtime for OG image
- ✅ No client JS for static parts (server components)
- ✅ Critical CSS inlined via Tailwind/Next defaults

Run a Lighthouse pass after deploy and aim for Performance ≥ 95.

## 6. Analytics (optional)

Vercel Analytics: enable in dashboard, add `<Analytics />` to `app/layout.tsx`.
Plausible: drop their snippet in the same file.

## 7. Domain emails

`carolina@caja.work` should be set up wherever you host email (Fastmail, Google Workspace, Zoho). The portfolio doesn't send mail; the contact links open the user's mail client (`mailto:`) and WhatsApp.
