# Assets: Typography, Photography, Icons, Color & SVG

> Last verified: 2026-12-01

Studio-grade sites feel tangible because of **real photography, restrained sculptural typography, and one coherent icon family**—not because of decorative badges or CSS grids.

---

## Typography Sources

| Source | URL & Repo | License & Status | When to Choose | Install / Usage Hint |
|---|---|---|---|---|
| **Fontshare** | [fontshare.com](https://www.fontshare.com) *(Indian Type Foundry)* | Dual license: SIL OFL (open fonts) & ITF Free Font License (free for commercial web/print; **no redistributing raw font files**) · Active | Foundry-grade editorial & modern sans/serif faces (`Switzer`, `Satoshi`, `General Sans`, `Cabinet Grotesk`, `Boska`, `Sentient`). | `<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600&display=swap" />` |
| **Fontsource** | [fontsource.org](https://fontsource.org) · [fontsource/fontsource](https://github.com/fontsource/fontsource) | Mostly SIL OFL v1.1 / Apache-2.0 *(verify per package)* · Active | **Preferred for production:** self-hosted `@fontsource-variable/*` npm packages give zero third-party font requests and instant bundling. | `npm install @fontsource-variable/albert-sans` |
| **Google Fonts** | [fonts.google.com](https://fonts.google.com) | Mostly SIL OFL v1.1 / Apache-2.0 · Active | Broad script coverage and quick prototyping; always use `preconnect` + `&display=swap`. | `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=...&display=swap" />` |

### Fresh Anti-Slop Typography Choices (Skip Overexposed AI Fonts)

- **Skip as reflexive defaults:** `Inter`, `Roboto`, `Space Grotesk`, `Plus Jakarta Sans`, `Instrument Serif` (especially single italic words), and `JetBrains Mono` (for decorative `01 //` kickers).
- **Use sculptural display weights:** Real studio brands frequently set hero headlines at weight **`400` or `500`** with tight tracking (`-0.03em` to `-0.045em`) and `line-height: 0.96–1.04`, relying on sheer scale contrast rather than heavy `700`/`800` shouting.
- **Single-family mastery:** One disciplined variable neo-grotesque (such as `Albert Sans Variable` or `Switzer`) with `font-variant-numeric: tabular-nums` for numbers often looks far more authentic than forcing three mismatched fonts onto one screen.

| Aesthetic / Scene | Display Face | Body Face | Package / Source |
|---|---|---|---|
| **Industrial / Precision Hardware** | `Albert Sans Variable` (`400`/`500`) | `Albert Sans Variable` | `@fontsource-variable/albert-sans` |
| **Modern Studio / Editorial** | `Switzer` or `Satoshi` | `Switzer` or `General Sans` | Fontshare |
| **Literary / Architectural Monograph** | `Newsreader Variable` | `Figtree Variable` | `@fontsource-variable/newsreader` + `@fontsource-variable/figtree` |
| **Mid-Century / Expressive Brand** | `Cabinet Grotesk` or `Bricolage Grotesque` | `General Sans` or `DM Sans` | Fontshare / `@fontsource-variable/bricolage-grotesque` |
| **Avant-Garde / Cultural** | `Syne Variable` or `Epilogue Variable` | `Albert Sans Variable` | `@fontsource-variable/syne` / `@fontsource-variable/epilogue` |

---

## Visual Media Honesty & Art-Directed Photography

1. **Never fake physical objects with inline `<svg>` clip-art.** If the site features a physical product, person, workspace, or landscape, source real photography from the user, **Unsplash** / **Pexels**, or an image-generation tool. Reserve `<svg>` strictly for icons, logotypes, hairlines, and data charts.
2. **Compose images for typography.** When a photograph sits behind hero text, frame the subject off-center so quiet shadow or sky occupies the text half, apply a smooth directional gradient scrim (`pointer-events-none`), and keep `object-cover` with explicit aspect ratios to prevent layout shift (CLS).
3. **Never place boxes over photos unless truly interactive.** Let edge-to-edge photography breathe without floating tags, star ratings, or fake badges stamped across the image.

| Source | URL | License & Status | When to Choose | Usage Rule |
|---|---|---|---|---|
| **Unsplash** | [unsplash.com](https://unsplash.com) | Unsplash License (free commercial; no attribution required) · Active | Documentary, architectural, portrait, and studio photography. | Use `loading="lazy"` below the fold, `decoding="async"`, and explicit dimensions. |
| **Pexels** | [pexels.com](https://www.pexels.com) | Pexels License (free commercial; no attribution required) · Active | High-res editorial photos and muted ambient background video. | Avoid generic staged office/laptop stock; choose moody or candid location shots. |

---

## Icons (Pick ONE Family Per Project)

| Library | URL & Repo | License & Status | When to Choose | Install Hint |
|---|---|---|---|---|
| **Lucide** | [lucide.dev](https://lucide.dev) · [lucide-icons/lucide](https://github.com/lucide-icons/lucide) | ISC · ~26k stars · Active | Clean 2px-stroke default; ships natively with shadcn/ui. | `npm install lucide-react` |
| **Phosphor Icons** | [phosphoricons.com](https://phosphoricons.com) · [phosphor-icons/react](https://github.com/phosphor-icons/react) | MIT · Active | 6 weights (Thin through Fill/Duotone) for subtle visual warmth. | `npm install @phosphor-icons/react` |
| **Heroicons** | [heroicons.com](https://heroicons.com) · [tailwindlabs/heroicons](https://github.com/tailwindlabs/heroicons) | MIT · ~24k stars · Active | Crisp 24px outline / 20px solid UI icons by the Tailwind team. | `npm install @heroicons/react` |
| **Tabler Icons** | [tabler.io/icons](https://tabler.io/icons) · [tabler/tabler-icons](https://github.com/tabler/tabler-icons) | MIT · ~23k stars · Active | 5,000+ icons for engineering, hardware, and SaaS interfaces. | `npm install @tabler/icons-react` |
| **Iconify** | [iconify.design](https://iconify.design) | MIT tooling; per-set open licenses · Active | Unified access to 100k+ icons including brand logos (`simple-icons:*`). | `npm install @iconify/react` |

---

## Color Palette & OKLCH Tools

| Tool | URL | License & Status | When to Choose |
|---|---|---|---|
| **Tailwind v4 OKLCH Colors** | [tailwindcss.com/docs/colors](https://tailwindcss.com/docs/colors) | MIT · Active | Perceptually uniform color ramps for Tailwind CSS v4. |
| **OKLCH Color Picker** | [oklch.com](https://oklch.com) | MIT · Active | Tuning lightness (`L`) for WCAG contrast while holding hue (`H`) and chroma (`C`) steady. |
| **Radix Colors** | [radix-ui.com/colors](https://www.radix-ui.com/colors) | MIT · Active | 12-step WCAG-calibrated light/dark UI scales with P3 wide-gamut support. |
| **Realtime Colors** | [realtimecolors.com](https://www.realtimecolors.com) | Free output · Active | Testing text, surface, and accent contrast on a live layout. |
| **Coolors** | [coolors.co](https://coolors.co) | Free commercial palettes · Active | Exploring cohesive 4–5 color harmonies with color-blindness checks. |
| **tweakcn** | [tweakcn.com](https://tweakcn.com) · [jnsahaj/tweakcn](https://github.com/jnsahaj/tweakcn) | Apache-2.0 · Active | Visual OKLCH theme generator exporting CSS variables for `shadcn/ui`. |

---

## Subtle Textures & Vector Accents

| Resource | URL | License & Status | Usage Rule |
|---|---|---|---|
| **Haikei** | [haikei.app](https://haikei.app) | Free commercial (no attribution; no competing generator) · Active | Subtle low-contrast section backdrops only (`4–10%` contrast shift). |
| **SVG Backgrounds** | [svgbackgrounds.com](https://www.svgbackgrounds.com) | Free & commercial tiers (check per pattern) · Active | Recolor to scene tokens; skip default neon/purple presets. |
| **unDraw** | [undraw.co](https://undraw.co) | Custom permissive free commercial (no attribution) · Active | Empty states/onboarding only when real photos don't fit; recolor to `--color-accent`. |
