# AGENTS.md

Guidelines for agents and contributors working on `xingh0825/xing-hao-website`.

## Project & Stack

- **Site**: Personal portfolio and blog for **Xing (Zane) Hao** (`https://www.xinghao.me`).
- **Stack**: Astro 7.5 + TypeScript 6 + MDX + Sharp, deployed as a static site on Vercel (`pnpm build` -> `dist/`).

## Commands & Runtime

```bash
pnpm install --frozen-lockfile   # Install dependencies
pnpm dev                         # Start local dev server
pnpm check                       # Run Astro + TypeScript checks
pnpm build                       # Build static site to dist/
pnpm preview                     # Preview built output locally
```

- **Node version**: Preserve `"engines": { "node": "26.x" }` in `package.json` for Vercel deployments. Cloud devboxes running Node `>=22.23.4` satisfy Astro and MDX requirements (an engine warning from `pnpm` is expected).

## Content Architecture

- Projects live in `src/content/projects/*.mdx` and blog posts live in `src/content/blog/*.mdx`, both validated by Zod schemas in `src/content.config.ts`.
- Use `src/components/Figure.astro` for article/project images (Sharp automatically optimizes them to WebP) and `src/components/VideoEmbed.astro` for Bilibili embeds with optional YouTube mirror links.

## Bilingual (i18n) Rules

- UI strings live in `src/i18n/translations.ts`. Both `en` and `zh` objects must match `TranslationDict`.
- `src/scripts/i18n.ts` applies translations via `data-i18n`, `data-i18n-html`, and `data-lang-only="en" | "zh"`.
- Keep English and Chinese metadata in sync (years, tags, tense, captions).
- Keep SSR fallback text in `.astro` templates aligned with `translations.en`.

## Media & Asset Policy

- Compress display images before committing them under `src/assets/images/`. Do not leave unused images in `src/assets/` or commit raw multi-MB originals.
- Keep lightweight resumes in `public/files/`.
- Host large PDFs (portfolio, thesis) via GitHub Releases (`assets-v1` or newer) and reference them centrally through `src/config/assets.ts`.

## Deployment & SEO Guardrails

- Preserve all legacy `.html` 301 redirects and immutable cache headers (`/_astro/*`, `/webfonts/*`) in `vercel.json`.
- Maintain canonical URLs, Open Graph / Twitter Card metadata in `src/layouts/BaseLayout.astro`, `public/favicon.svg`, `public/robots.txt`, `/rss.xml`, and `@astrojs/sitemap` (`sitemap-index.xml`).

## Git & Verification

- Always branch off `main` and submit changes via a Pull Request rather than pushing directly to `main`.
- Run `pnpm check && pnpm build` before pushing.
- Visually verify UI, navigation, modal, and EN/ZH i18n changes via `pnpm preview` / browser testing when modifying pages, layouts, styles, or scripts.
