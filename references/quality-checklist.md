# Quality Checklist (Pre-Ship & Visual AI-Tell Audit)

> Last verified: 2026-12-01

Run through every section before calling a frontend task complete. Passing `npm run build` is the starting line, not the finish line.

---

## 1. Accessibility & Interaction Micro-Craft
- [ ] **Color contrast:** Body text meets `>= 4.5:1` and large headings/UI components meet `>= 3:1` against their actual tinted/drenched background or photo scrim.
- [ ] **Curved focus rings:** Every link, button, tab, and input shows a clear `:focus-visible` ring (prefer `box-shadow` rings so rounded controls don't clip).
- [ ] **Keyboard navigation:** Tab order follows visual order; dialogs trap focus and close on `Escape`; `<form>` elements submit on `Enter`.
- [ ] **Input & hover polish:** Mobile inputs are `>= 16px` (prevents iOS Safari auto-zoom); hover effects are isolated in `@media (hover: hover)`; **font-weight never changes on hover/active** (no layout jitter).
- [ ] **Semantics & alt text:** Single `<h1>`, logical `<h2>`–`<h3>` hierarchy, landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`), descriptive `alt` on content photography, `aria-hidden="true"` on decorative SVGs.

## 2. Responsive Layout (`360px`, `768px`, `1280px`)
- [ ] **Zero horizontal overflow:** Verify no element extends past viewport width at `360px` (mobile), `768px` (tablet), and `1280px` (desktop).
- [ ] **Fluid typography & framing:** Hero headlines use `clamp(...)`; full-bleed hero photography keeps subject and typography separated cleanly on both mobile and desktop.
- [ ] **Touch targets:** Interactive controls are at least `40–44px` tall on touch screens.

## 3. Performance & Assets
- [ ] **Fonts:** Anti-aliased (`-webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility`), subsetted with `font-display: swap` or self-hosted via `@fontsource-variable/*`.
- [ ] **Images:** Real/editorial photography properly compressed, `loading="lazy"` below the fold, `decoding="async"`, and explicit `width`/`height` or `aspect-*`.
- [ ] **Bundle discipline:** Production build (`npm run build`) completes with zero TypeScript or bundler errors; heavy 3D libraries are lazy-loaded.

## 4. User Preferences
- [ ] **`prefers-reduced-motion`:** Verified in CSS and JS (`<MotionConfig reducedMotion="user">` / `useReducedMotion()` / `gsap.matchMedia()`).
- [ ] **`prefers-color-scheme`:** Supports clean theme switching or intentionally declares a single physical-scene theme without unstyled browser controls.

## 5. Runtime, Links & Deploy Paths
- [ ] **Zero console errors or failed network requests** when previewed live.
- [ ] **Every interactive control works:** No dead `href="#"` placeholders; animated `layoutId` pills use `pointer-events-none` so clicks never drop.
- [ ] **Base-path safety (GitHub Pages):** `dist/index.html` asset URLs respect `base: "/<repo>/"`, and `dist/404.html` exists for SPA routes.

## 6. Metadata, SEO & Sharing
- [ ] **Title & description:** Unique `<title>` and `<meta name="description" content="..." />`.
- [ ] **Open Graph:** `og:title`, `og:description`, `og:type`, and `og:image` set in `index.html`.
- [ ] **Favicon:** Custom SVG/PNG favicon matching the brand (not the default Vite logo).

## 7. Companion Pass
- [ ] **Impeccable pass (if installed):** Run Impeccable `critique` and `polish` and resolve all P0/P1 findings.

## 8. Ruthless Visual Squint & AI-Tell Rejection Gate

If a browser preview or screenshot tool is available, inspect the rendered `1280×800` hero screenshot and **reject and fix immediately** if ANY of these appear:

1. **Gen-1 AI tells:** purple-to-blue gradients, `Inter`-only typography, glowing orbs, 3 identical emoji cards, fake logo strips.
2. **Gen-2 AI tells:** reflexive beige/cream + terracotta/orange, `Space Grotesk` / `Instrument Serif` italics / `JetBrains Mono` kickers, floating eyebrow pill with colored dot, `01 //` double-slash tags, CSS graph-paper grid background.
3. **Cardocalypse:** `> 1` bordered box in the hero or **any** card nested inside another card.
4. **Cartoon `<svg>` art:** any physical hardware device, person, or landscape drawn with hand-coded `<svg>` primitives instead of real/generated photography.
5. **Duplicate primary CTA:** the same bright CTA button repeated in both the navbar and hero.
6. **Cramped composition:** text colliding with the main subject of a photo, lingering focus outline in default resting state, or missing focal hierarchy.
