# Assets: Typography, Icons, Images, Color & SVG

> Last verified: 2026-12-01

Thoughtful typography, cohesive icons, and calibrated colors carry more visual weight than flashy animations. Never fall back to Inter + random emojis + uncalibrated hex values.

---

## Typography Sources

| Source | URL & Repo | License & Status | When to Choose | Install / Usage Hint |
|---|---|---|---|---|
| **Google Fonts** | [fonts.google.com](https://fonts.google.com) | Mostly SIL OFL v1.1 / Apache-2.0 · Active | Broadest language support and instant CDN prototyping. Always use `preconnect` + `&display=swap`. | `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=...&display=swap" />` |
| **Fontshare** | [fontshare.com](https://www.fontshare.com) *(Indian Type Foundry)* | Dual license: SIL OFL (open fonts) & ITF Free Font License (free for commercial web/print; **no redistributing raw font files**) · Active | Distinctive editorial & studio faces (Cabinet Grotesk, Clash Display, Satoshi, Zodiak, Switzer, Boska, General Sans) that don't look like Google Fonts defaults. | `<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@600&f[]=satoshi@400,500,700&display=swap" />` |
| **Fontsource** | [fontsource.org](https://fontsource.org) · [fontsource/fontsource](https://github.com/fontsource/fontsource) | Mostly SIL OFL v1.1 / Apache-2.0 *(verify per package)* · Active | **Preferred for production:** self-hosts fonts as npm packages (`@fontsource-variable/*`) so there are zero third-party font requests and faster LCP. | `npm install @fontsource-variable/fraunces @fontsource-variable/plus-jakarta-sans` |

### Anti-Slop Font Pairings (Skip Inter / Roboto / Arial)

| Aesthetic Direction | Display Face | Body Face | Monospace (if needed) |
|---|---|---|---|
| **Editorial Magazine** | `Instrument Serif` or `Fraunces` | `Plus Jakarta Sans` or `Switzer` | `JetBrains Mono` |
| **Swiss / Industrial** | `Space Grotesk` or `Cabinet Grotesk` | `DM Sans` or `General Sans` | `IBM Plex Mono` |
| **Warm Organic** | `Lora` or `Zodiak` | `Nunito Sans` or `Satoshi` | `JetBrains Mono` |
| **Dark Technical** | `Syne` or `Outfit` | `Manrope` or `Plus Jakarta Sans` | `JetBrains Mono` |
| **Brutalist / Zine** | `Archivo Black` or `Syne` | `Space Mono` or `IBM Plex Sans` | `Space Mono` |

**Why font loading matters:** Always subset to needed scripts, declare `font-display: swap` (included automatically by Fontsource and `&display=swap`), and avoid loading more than 2 font families (or 3–4 weights) so First Contentful Paint stays fast.

---

## Icons (Pick ONE Family Per Project)

Mixing stroke weights or corner radii across two icon packs immediately looks assembled rather than designed. Pick one set and stick to it across every button, nav item, and badge.

| Library | URL & Repo | License & Status | When to Choose | Install Hint |
|---|---|---|---|---|
| **Lucide** | [lucide.dev](https://lucide.dev) · [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | ISC · ~26k stars · Active | Clean 2px-stroke default; ships natively with shadcn/ui. | `npm install lucide-react` |
| **Phosphor Icons** | [phosphoricons.com](https://phosphoricons.com) · [phosphor-icons/react](https://github.com/phosphor-icons/react) | MIT · Active | When you want **6 weights** (Thin, Light, Regular, Bold, Fill, Duotone) for visual warmth or active nav states. | `npm install @phosphor-icons/react` |
| **Heroicons** | [heroicons.com](https://heroicons.com) · [tailwindlabs/heroicons](https://github.com/tailwindlabs/heroicons) | MIT · ~24k stars · Active | Crisp 24px outline / 20px solid UI icons crafted by the Tailwind team. | `npm install @heroicons/react` |
| **Tabler Icons** | [tabler.io/icons](https://tabler.io/icons) · [tabler/tabler-icons](https://github.com/tabler/tabler-icons) | MIT · ~23k stars · Active | Huge 5,000+ icon catalog for dense engineering, CAD, hardware, or SaaS tools. | `npm install @tabler/icons-react` |
| **Iconify** | [iconify.design](https://iconify.design) | MIT tooling; per-set open licenses · Active | Unified access to 100k+ icons including brand/technology logos (`simple-icons:*`). | `npm install @iconify/react` |

---

## Photography & Stock Media

| Source | URL | License & Status | When to Choose | Usage Rule |
|---|---|---|---|---|
| **Unsplash** | [unsplash.com](https://unsplash.com) | Unsplash License (free commercial; no attribution required) · Active | Real editorial photography, portraits, architecture, hardware, studio scenes. | Size images to container dimensions, use `loading="lazy"` below the fold, and always set explicit `width`/`height` or `aspect-*` to prevent CLS. |
| **Pexels** | [pexels.com](https://www.pexels.com) | Pexels License (free commercial; no attribution required) · Active | Free stock photography and short muted ambient background video clips. | Prefer real domain photography over generic "smiling team pointing at laptop" stock. |

---

## Color Palette & OKLCH Tools

| Tool | URL | License & Status | When to Choose |
|---|---|---|---|
| **Tailwind v4 OKLCH Colors** | [tailwindcss.com/docs/colors](https://tailwindcss.com/docs/colors) | MIT · Active | Ready-made perceptually uniform color ramps for Tailwind CSS v4. |
| **Realtime Colors** | [realtimecolors.com](https://www.realtimecolors.com) | Free output · Active | Previewing background, text, primary, and accent contrast on a **live page layout** before coding. |
| **Coolors** | [coolors.co](https://coolors.co) | Free commercial palettes · Active | Exploring cohesive 4–5 color harmonies and checking color-blindness simulation. |
| **tweakcn** | [tweakcn.com](https://tweakcn.com) · [jnsahaj/tweakcn](https://github.com/jnsahaj/tweakcn) | Apache-2.0 · Active | Visual theme editor that exports OKLCH CSS variables directly for **shadcn/ui** + Tailwind v4. |
| **OKLCH Color Picker** | [oklch.com](https://oklch.com) | MIT · Active | Adjusting lightness (`L`) for WCAG contrast while keeping hue (`H`) and chroma (`C`) consistent across light/dark modes. |
| **Radix Colors** | [radix-ui.com/colors](https://www.radix-ui.com/colors) | MIT · Active | Accessible 12-step UI scales (steps 1–2 backgrounds, 6–8 borders, 11–12 text) with built-in dark mode & P3 support. |

---

## SVG Backgrounds & Illustrations

| Resource | URL | License & Status | When to Choose | Usage Rule |
|---|---|---|---|---|
| **Haikei** | [haikei.app](https://haikei.app) | Free commercial (no attribution required; cannot build competing generator) · Active | Subtle layered waves, organic blobs, low-poly grids, or stacked peaks as a single section backdrop. | Keep contrast low (`4–12%` opacity shift) so foreground text stays effortless to read. |
| **SVG Backgrounds** | [svgbackgrounds.com](https://www.svgbackgrounds.com) | Free & commercial tiers (check per-pattern terms) · Active | Crisp geometric CSS/SVG surface textures for hero or footer bands. | Customize fill colors to your CSS tokens rather than pasting default purple/blue presets. |
| **unDraw** | [undraw.co](https://undraw.co) | Custom permissive free commercial (no attribution required; cannot build competing illustration site) · Active | Clean spot illustrations for empty states, onboarding, or feature diagrams when real photography isn't available. | **Always recolor** the illustration accent hex to match your `--color-accent`. |
