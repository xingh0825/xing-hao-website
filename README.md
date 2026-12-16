# Xing Hao's Personal Website

Personal portfolio and blog of **Xing (Zane) Hao** (`https://www.xinghao.me`).

## Stack

- **Framework**: Astro + TypeScript + MDX
- **Deployment**: Vercel (`pnpm build` -> `dist/`)
- **Media & Assets**:
  - Images in `src/assets/images/` are automatically optimized by Sharp into WebP/AVIF at build time.
  - Lightweight resumes live in `public/files/`.
  - Large PDFs (portfolio & thesis) are hosted via GitHub Releases (`assets-v1`) and referenced in `src/config/assets.ts`.

## Commands

```bash
pnpm dev       # Start local dev server
pnpm check     # Run Astro + TypeScript checks
pnpm build     # Build static site to dist/
pnpm preview   # Preview built output locally
```
