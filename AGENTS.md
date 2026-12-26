# AGENTS.md

Guidelines for agents and contributors working on `xingh0825/xing-hao-website`.

## Project & Stack

- **Site**: Personal portfolio and blog for **Xing (Zane) Hao** (`https://www.xinghao.me`).
- **Stack**: Astro 7.5 + TypeScript 6 + MDX + Sharp, deployed as a static site on **Cloudflare Workers Static Assets** (`pnpm build` -> `dist/`).

## Commands & Runtime

```bash
pnpm install --frozen-lockfile   # Install dependencies
pnpm dev                         # Start local dev server
pnpm check                       # Run Astro + TypeScript checks
pnpm build                       # Build static site to dist/
pnpm preview                     # Preview built output locally
```

- **Node version**: `"engines": { "node": ">=22.23.4" }` satisfies Astro 7.5 / MDX 8.2. Cloudflare Workers Builds and GitHub Actions CI run Node 24 LTS; cloud devboxes run Node 22.23.5+.

## Content Architecture

- Projects live in `src/content/projects/*.mdx` and blog posts live in `src/content/blog/*.mdx`, both validated by Zod schemas in `src/content.config.ts`.
- Use `src/components/Figure.astro` for article/project images (Sharp automatically optimizes them to WebP) and `src/components/VideoEmbed.astro` for Bilibili embeds with optional YouTube mirror links.
- Internal page URLs use trailing slashes (`trailingSlash: 'always'` in `astro.config.mjs`) to match Cloudflare Static Assets routing without extra redirects.

## Bilingual (i18n) Rules

- UI strings live in `src/i18n/translations.ts`. Both `en` and `zh` objects must match `TranslationDict`.
- `src/scripts/i18n.ts` applies translations via `data-i18n`, `data-i18n-html`, and `data-lang-only="en" | "zh"`.
- Keep English and Chinese metadata in sync (years, tags, tense, captions).
- Keep SSR fallback text in `.astro` templates aligned with `translations.en`.

## Media, Resume Sync & Asset Policy

- Compress display images before committing them under `src/assets/images/`. Do not leave unused images in `src/assets/` or commit raw multi-MB originals.
- **Automated Resume Sync (`src/data/` & `public/files/`)**: `src/data/resume.json`, `public/files/Resume_EN.pdf`, `public/files/Resume_CN.pdf`, and `public/files/resume-meta.json` are automatically pushed from the private Typst resume repository via GitHub Actions. **Do not manually edit or overwrite these files.** `/resume/` is rendered statically at build time from `src/data/resume.json` (`src/pages/resume/index.astro` + `src/styles/resume-page.css`) with `noindex` protection and no public download buttons.
- Host large PDFs (portfolio, thesis) via GitHub Releases (`assets-v1` or newer) and reference them centrally through `src/config/assets.ts`.

## Deployment & SEO Guardrails

- Maintain Cloudflare Workers Static Assets configuration in `wrangler.jsonc` (`assets.directory: "./dist"`, `assets.not_found_handling: "404-page"`).
- Preserve all legacy `.html` 301 redirects in `public/_redirects`.
- Preserve security headers (`X-Content-Type-Options`, `Referrer-Policy`), immutable cache headers (`/_astro/*`, `/webfonts/*`), and `X-Robots-Tag: noindex, nofollow` (`/files/*`, `/resume`, `/resume/*`) in `public/_headers`.
- Maintain canonical URLs, Open Graph / Twitter Card metadata in `src/layouts/BaseLayout.astro`, `public/favicon.svg`, `public/robots.txt`, `/rss.xml`, and `@astrojs/sitemap` (`sitemap-index.xml`, excluding `/resume/`).

## Git & Verification

- Always branch off `main` and submit changes via a Pull Request rather than pushing directly to `main`.
- Run `pnpm check && pnpm build` before pushing.
- Visually verify UI, navigation, modal, `/resume/` rendering, and EN/ZH i18n changes via `pnpm preview` / browser testing when modifying pages, layouts, styles, or scripts.
