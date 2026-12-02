# Stack Selection & Deployment

> Last verified: 2026-12-02

Pick the simplest stack that fits the site's actual interactivity and content model. Do not reach for SSR or heavy meta-frameworks when a static bundle does the job cleanly.

---

## Stack Decision Matrix

| Stack | When to Choose | One-Line Setup |
|---|---|---|
| **Vite + React + TypeScript + Tailwind v4** *(Default)* | Interactive apps, portfolios, product landing pages, dashboards, shadcn/ui + Motion sites. | `npm create vite@latest my-app -- --template react-ts && cd my-app && npm install tailwindcss @tailwindcss/vite` |
| **Astro** ([astro.build](https://astro.build)) | Content-heavy sites, blogs, documentation, portfolios where near-zero JS and fast SEO matter (mount React/Motion islands only where interactive). | `npm create astro@latest` |
| **Next.js** ([nextjs.org](https://nextjs.org)) | **Only when server features are genuinely needed** (SSR, server actions, dynamic OG routes, auth middleware). | `npx create-next-app@latest` |
| **Plain HTML + CSS + Vanilla JS** | Single-page brochures, ultra-fast microsites, or zero-build embeds. | `index.html` + `styles.css` + native CSS / `<script type="module">` |

> **Backend scope:** If the app later needs authentication, database persistence, or file storage, connect a hosted BaaS like [Supabase](https://supabase.com) or [Firebase](https://firebase.google.com) — backend and database architecture are outside the scope of this skill.

### Tailwind CSS v4 & Vite TypeScript Wiring

Tailwind v4 uses CSS-first configuration (`@import "tailwindcss";` and `@theme`) — no `tailwind.config.js` or `postcss.config.js` needed:

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

When importing local `.jpg`, `.png`, `.webp`, or `.svg` assets in Vite + TypeScript, ensure `src/vite-env.d.ts` exists with `/// <reference types="vite/client" />` so `tsc -b` does not fail with `TS2307`.

---

## Deploying to GitHub Pages (Optional Default)

Offer **GitHub Pages** first when the user wants free static hosting (especially when they already host code on GitHub). It is free for public repositories, requires zero external accounts, and deploys straight from GitHub Actions.

### Critical GitHub Pages Gotchas

1. **Project sites live at `/<repo>/`, not `/`:**
   Unless deploying to `<username>.github.io` (user root) or a custom domain with `CNAME`, configure the framework base path AND avoid leading-slash hardcoded URLs like `/favicon.svg` or `/images/hero.jpg` (use `./favicon.svg`, `%BASE_URL%favicon.svg` in `index.html`, `import.meta.env.BASE_URL`, or ES module `import`s):
   - **Vite:** Set `base: "/<repo-name>/"` in `vite.config.ts`.
   - **Astro:** Set `site: "https://<username>.github.io"` and `base: "/<repo-name>"` in `astro.config.mjs`.
   - **Next.js:** Set `output: "export"`, `basePath: "/<repo-name>"`, and `images: { unoptimized: true }` in `next.config.mjs`, plus create an empty `public/.nojekyll` file so `_next/` directories are not ignored by Jekyll.
2. **Client-side SPA routing 404s on refresh:**
   GitHub Pages returns a 404 for unknown sub-paths like `/<repo>/projects/rover`. For React SPAs, copy `dist/index.html` to `dist/404.html` during build/CI **and** pass `basename={import.meta.env.BASE_URL}` to `<BrowserRouter>` (or use `HashRouter`). Static MPAs like Astro with custom `404.astro` do not need the `404.html` copy.
3. **Static files only — zero secrets:**
   GitHub Pages runs no server code. Never embed API keys, private tokens, or secret `VITE_*` variables in client code; everything in `dist/` is public.
4. **One-time repo setting required:**
   In GitHub -> **Settings -> Pages -> Build and deployment -> Source**, switch from *Deploy from a branch* to **GitHub Actions**.

### Working GitHub Actions Workflow for Vite (`.github/workflows/deploy.yml`)

Use an active Node LTS line (`"24"` Maintenance LTS through April 2028; Node 20 reached EOL on April 30, 2026) and current Pages actions (`configure-pages@v5`, `upload-pages-artifact@v3`, `deploy-pages@v5`):

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: "24"
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Create SPA 404 fallback
        run: cp dist/index.html dist/404.html

      - name: Setup Pages
        uses: actions/configure-pages@v5

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: "./dist"

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v5
```

---

## Free Hosting Alternatives

| Host | URL | Free Tier Highlights | When to Choose Over GitHub Pages |
|---|---|---|---|
| **Cloudflare Workers (Static Assets)** | [workers.cloudflare.com](https://workers.cloudflare.com) | **Unlimited static bandwidth**, commercial use allowed, 3,000 build min/mo, 100k dynamic requests/day | **Cloudflare's current primary platform** (Cloudflare advises starting new projects here rather than Cloudflare Pages, which is in maintenance mode). Best for high-traffic commercial sites or adding edge API routes. |
| **Cloudflare Pages** | [pages.cloudflare.com](https://pages.cloudflare.com) | Unlimited static bandwidth, 500 builds/mo, commercial allowed | Legacy Git-connected Jamstack workflow (still supported, but in maintenance mode compared to Workers Static Assets). |
| **Netlify** | [netlify.com](https://www.netlify.com) | ~100 GB/mo bandwidth, 300 build min/mo, commercial allowed | Built-in static form handling (`data-netlify="true"`), `_redirects` SPA routing, and branch deploy previews. |
| **Vercel** | [vercel.com](https://vercel.com) | 100 GB/mo bandwidth, instant PR previews (**Hobby tier is non-commercial only**) | Personal/open-source Next.js or Astro apps that want zero-config previews and serverless routes. |
