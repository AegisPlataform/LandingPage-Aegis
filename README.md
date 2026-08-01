# Aegis — Landing Page

Marketing site and documentation for **Aegis**, a non-custodial, wallet-first
crypto trading automation platform. Dark theme with a gold accent, built to
share the exact visual identity of the Aegis dashboard.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** (CSS-first, no config file) + a token layer transcribed
  from `aegis-dashboard`
- **Fumadocs** for the `/docs` section (MDX + embedded search)
- **React Three Fiber** + **drei** for the 3D roadmap
- **Bun** as the package manager

## Prerequisites

- Node.js `>= 22`
- Bun `>= 1.3`

## Getting started

```bash
bun install          # installs deps and generates the Fumadocs source (.source/)
bun run dev          # http://localhost:3000
```

## Scripts

| Script | What it does |
| --- | --- |
| `bun run dev` | Start the dev server |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run lint` | ESLint |
| `bun run typecheck` | `tsc --noEmit` |
| `bun run format` | Prettier write |
| `bun run postinstall` | Regenerate `.source/` (run after adding/renaming docs) |

## Environment variables

The public ones are optional with fallbacks; the blog token is a server-only secret.

| Variable | Purpose | Fallback |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (metadata, sitemap, JSON-LD) | `https://aegis.trade` |
| `NEXT_PUBLIC_APP_URL` | "Launch App" / "Connect Wallet" target | `https://app.aegis.trade` |
| `BLOG_PUBLISH_TOKEN` | Bearer secret for `POST /api/blog/publish` (must equal the Aegis Marketing backend's `BLOG_TOKEN`). If unset, the route returns `503`. | — |

## Blog

`/blog` is a second Fumadocs collection (`content/blog/`, schema in
`source.config.ts`). Posts are created by the **Aegis Marketing** publisher —
planned, written, reviewed and **human-approved** — which calls
`POST /api/blog/publish` (`src/app/api/blog/publish/route.ts`, bearer-authed) to
write `content/blog/<slug>.mdx`.

The route persists a post through a **sink** (`BLOG_SINK`, or auto-detected):

- **`fs`** (local dev): writes `content/blog/<slug>.mdx`. Fumadocs regenerates its
  index on file change, so the post appears live at `/blog/<slug>` immediately.
- **`github`** (Vercel/prod, where the FS is ephemeral/read-only): commits the
  file via the GitHub Contents API on `BLOG_GIT_BRANCH`, which triggers a
  redeploy. Set `BLOG_GIT_REPO` (`owner/repo`) and `BLOG_GIT_TOKEN` (a PAT with
  **Contents: write**). Auto-selected when both are present.

## Project structure

```
content/docs/              # Fumadocs MDX + meta.json (edit docs here)
src/app/
  layout.tsx               # root: fonts, anti-FOUC theme script, metadata, JSON-LD
  globals.css              # design tokens + Fumadocs theme bridge + Tailwind
  landing.css / home.css / pages.css   # component styles for the marketing area
  (marketing)/             # public pages (home + internal), share Header/Footer
  docs/                    # Fumadocs layout + [[...slug]] renderer
  api/search/route.ts      # docs search endpoint
  sitemap.ts / robots.ts   # SEO
src/components/
  layout/  ui/  device/  home/  roadmap/
src/lib/
  site.ts                  # nav, footer, social, URLs
```

## Theming

Dark is the default. The theme flips via `html[data-theme]` (kept in sync with
the `.dark` class Fumadocs expects), persisted in `localStorage` under
`aegis-landing-theme`, and restored before first paint by an inline script in
the root layout. All colors are semantic CSS custom properties defined in
`globals.css`, so switching themes never touches component code.

## Editing the docs

Add or edit `.mdx` files under `content/docs/`. Ordering is controlled by the
`meta.json` in each folder. After adding or renaming a file, run
`bun run postinstall` (or restart `bun run dev`) so the source index regenerates.

## Deployment

Deploys cleanly to **Vercel** (or any Node host): build with `bun run build`,
serve with `bun run start`. Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_APP_URL`
for the target environment. Unlike the dashboard, this site is indexable
(`robots.ts` allows all + exposes the sitemap).
