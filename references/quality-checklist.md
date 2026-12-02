# Quality Checklist (Pre-Ship Audit)

> Last verified: 2026-12-01

Run through every section before calling a frontend task complete. A site that looks sharp at `1440px` on your own machine but clips at `360px`, fails keyboard focus, or ships broken `/assets/` paths on GitHub Pages is unfinished.

---

## 1. Accessibility (WCAG AA)
- [ ] **Color contrast:** Body text meets `>= 4.5:1` and large headings/UI components meet `>= 3:1` against their actual tinted background.
- [ ] **Visible focus states:** Every link, button, tab, and input shows a clear `:focus-visible` ring (never `outline: none` without a replacement).
- [ ] **Keyboard navigation:** Tab order follows visual order; dialogs trap focus and close on `Escape`; mobile menus open/close with keyboard.
- [ ] **Semantics & alt text:** Single `<h1>`, logical `<h2>`–`<h3>` hierarchy, landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), descriptive `alt` on content images, `alt=""` / `aria-hidden="true"` on decorative SVGs.

## 2. Responsive Layout (`360px`, `768px`, `1280px`)
- [ ] **Zero horizontal overflow:** Check `document.documentElement.scrollWidth <= window.innerWidth` at `360px` (mobile), `768px` (tablet), and `1280px` (desktop).
- [ ] **Fluid typography & spacing:** Hero headlines use `clamp(...)` or responsive breakpoints so long words never clip off-screen on `360px`.
- [ ] **Touch targets:** Interactive buttons and nav links are at least `40–44px` tall on mobile.

## 3. Performance & Assets
- [ ] **Fonts:** Subsetted and loaded with `font-display: swap` (or self-hosted via `@fontsource-variable/*`); no system fallback flash to unrelated serif/sans proportions.
- [ ] **Images:** Properly sized, compressed, `loading="lazy"` below the fold, `decoding="async"`, and explicit `width`/`height` or `aspect-*` to prevent layout shift (CLS).
- [ ] **Bundle discipline:** Production build (`npm run build`) completes with zero TypeScript or bundler errors; heavy optional libraries (e.g., Three.js) are lazy-loaded.
- [ ] **Lighthouse check:** Run Lighthouse (or browser DevTools audit) when a preview server is available; aim for 90+ Performance and Accessibility.

## 4. User Preferences
- [ ] **`prefers-reduced-motion`:** Verified in CSS (`@media (prefers-reduced-motion: reduce)`) and JS (`<MotionConfig reducedMotion="user">` / `useReducedMotion()` / `gsap.matchMedia()`).
- [ ] **`prefers-color-scheme`:** Either supports clean light/dark theme tokens (`@custom-variant dark`) or intentionally declares a single coherent theme without half-styled browser defaults (scrollbars, form controls, `<dialog>`).

## 5. Runtime, Links & Deploy Paths
- [ ] **Zero console errors or broken requests:** Inspect browser console and network tab if previewing live.
- [ ] **Every interactive element works:** No dead `href="#"` placeholders, non-functional search bars, or silent buttons.
- [ ] **Base-path safety (GitHub Pages):** Check `dist/index.html` to confirm `<script>` and `<link>` URLs respect `base: "/<repo>/"`, and `dist/404.html` exists for SPA routes.

## 6. Metadata, SEO & Sharing
- [ ] **Title & description:** Unique `<title>` and `<meta name="description" content="..." />` tailored to the site.
- [ ] **Open Graph & Twitter cards:** `og:title`, `og:description`, `og:type`, and `og:image` (absolute URL or base-aware path) set in `index.html`.
- [ ] **Favicon:** Custom SVG or PNG favicon referencing the site's accent/mark (not the default Vite/React logo).

## 7. Final Craft & Companion Pass
- [ ] **Anti-slop check:** Re-read `references/design-direction.md` — confirm no accidental Inter-only fallback, uncustomized shadcn defaults, purple gradients, or repetitive 3-card grids slipped in.
- [ ] **Impeccable pass (if installed):** Run Impeccable `critique` (visual hierarchy & taste) and `polish` (alignment, spacing, micro-states) and fix every P0/P1 finding before delivery.
