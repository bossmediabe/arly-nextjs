# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing site for ARLY Construct (Belgian renovation company), v4. Astro 7 + React 19 islands + Tailwind CSS 4, trilingual (NL default, FR, EN). Production domain: https://arlyconstruct.be. Not a git repository.

## Commands

```bash
npm run dev          # astro dev server
npm run build        # astro check (type-check) + astro build — use this to validate changes
npm run build:fast   # astro build without type-check
npm run preview      # preview the build
npm start            # run the built Node server (dist/server/entry.mjs)
node scripts/brand-assets.mjs   # one-off: regenerates logo/favicon/og-image from kaynak/ and public/images/brand
```

There are no tests and no linter; `npm run build` (which runs `astro check`) is the only automated check.

## Deployment

`astro.config.mjs` picks the adapter at build time: `@astrojs/vercel` when `VERCEL` is set, otherwise `@astrojs/node` standalone (Hostinger). `output: "static"` — every page is prerendered; only `src/pages/api/*` routes opt out with `export const prerender = false`. `src/lib/server/rate-limit.ts` is an in-memory limiter that assumes a single Node process.

Env vars are documented in `.env.example` (SMTP via Microsoft 365, `ANTHROPIC_API_KEY`/`ADVISOR_MODEL` for the advisor, `AI_IMAGE_*` and `AI_DESIGN_DAILY_LIMIT` for the AI redesign tool). `.env.local` holds real secrets — don't read it into output.

`kaynak/` is raw source material (client photos, videos, the project presentation PDF that specs the ten tools). It is excluded from TS and deploys; processed assets live in `public/`.

## Architecture

### i18n routing (the main thing to get right)
- `src/i18n/config.ts`: Dutch has **no prefix** (`/diensten`), FR/EN are prefixed (`/fr/diensten`) — kept compatible with v2 URLs. Use `localizePath(path, lang)` for every internal link.
- Every page exists twice: `src/pages/<route>.astro` renders the view with `lang="nl"`, and `src/pages/[lang]/<route>.astro` renders the same view using `getStaticPaths = prefixedLangPaths` (fr, en). Page files are thin wrappers; the actual markup lives in `src/views/*.astro`, which take a `lang` prop. **Adding a page means adding a view plus both wrappers.**
- Strings come from two places:
  - `src/i18n/ui.ts` — short UI/chrome strings. The `nl` object defines the `UI` type; `fr`/`en` must match it (type-enforced). Access via `useUI(lang)`.
  - `src/data/{nl,fr,en}/` — long page content (home, diensten/services), typed by `src/data/types.ts`, accessed via `getHomeContent` / `getDienstenContent` in `src/data/index.ts`.
  - Some data files (`src/data/tools.ts`) instead hold `Record<Lang, string>` fields inline.
- Sitemap i18n is configured in `astro.config.mjs`.

### Tools (renovation tools)
- `src/data/tools.ts` defines the ten tools from the presentation PDF. Only slugs in `LIVE_TOOL_SLUGS` get pages built (`tools/[tool].astro` uses `liveTools`) and are linked anywhere — use `liveTools`/`isToolLive` rather than `tools` when rendering links.
- `src/views/Tool.astro` maps slug → React island in `src/components/islands/tools/`. Shared helpers in `tools/shared.tsx`.
- `src/lib/project-store.ts`: "Mijn project" — a localStorage-only project file that tools append entries to (images stored as downscaled JPEG data URLs).
- Pricing for the cost calculator lives in `src/data/pricing.ts` (excl. VAT, [low, high] ranges) — the client edits numbers there.

### API routes (`src/pages/api/`)
- `contact.ts` — single endpoint for the contact form and all quote forms (`kind`: contact | quick-quote | quote | project); honeypot field `website`; attachments validated with `src/lib/attachments.ts` (shared client/server limits, checked by extension); mails sent via `src/lib/server/mail.ts` (nodemailer). Email subjects/labels are in Dutch regardless of visitor language.
- `advisor.ts` — streams Claude responses for the "renovatiecoach" chat (`AdvisorChat` island); system prompt built in `src/lib/server/advisor-knowledge.ts` from company data and live tools. Returns 503 without credentials.
- `ai-design.ts` — AI room redesign via an OpenAI-compatible `/v1/images/edits` endpoint (Claude doesn't generate images); demo mode without `AI_IMAGE_API_KEY`; per-IP daily quota.
- All use `rateLimit` + `clientIp` from `src/lib/server/rate-limit.ts`.

### Styling
- Tailwind 4 configured in CSS (`src/styles/global.css` `@theme`), no tailwind.config. Fonts: Marcellus (display) + Figtree (sans) via fontsource.
- The `brass*` color tokens are historical names: they now hold the wine/graphite accent, not brass.
- Sub-page hero images are mapped in `src/data/heroes.ts`. Scroll-reveal animations use the `data-reveal` attribute (observer in `src/layouts/Base.astro`).
- Path alias: `@/*` → `src/*`.
