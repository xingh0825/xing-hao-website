# Xing Hao's Personal Website

Personal portfolio and blog of **Xing (Zane) Hao** (`https://www.xinghao.me`).

## Stack

- **Framework**: Astro + TypeScript + MDX
- **Deployment**: Cloudflare Workers Static Assets (`pnpm build` -> `dist/`, configured via `wrangler.jsonc`, `public/_redirects`, `public/_headers`)
- **Media & Assets**:
  - Images in `src/assets/images/` are automatically optimized by Sharp into WebP/AVIF at build time.
  - Sanitized public resume data (`src/data/resume.json`) and PDFs (`public/files/Resume_EN.pdf`, `public/files/Resume_CN.pdf`, `public/files/resume-meta.json`) are synced automatically from a private Typst repository; `/resume/` is rendered natively as static bilingual HTML (marked `noindex`, online reading only).
  - Large PDFs (portfolio & thesis) are hosted via GitHub Releases (`assets-v1`) and referenced in `src/config/assets.ts`.

## Commands

```bash
pnpm dev       # Start local dev server
pnpm check     # Run Astro + TypeScript checks
pnpm build     # Build static site to dist/
pnpm preview   # Preview built output locally
```
