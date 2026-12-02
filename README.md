# Beautiful Frontend

An open, cross-agent skill (`SKILL.md` + curated reference guides) that steers AI coding agents past both **Gen-1 AI slop** (purple gradients, `Inter` everywhere, glowing orbs, 3 emoji cards) and **Gen-2 AI slop** (reflexive beige+orange palettes, `Space Grotesk`/`Instrument Serif` defaults, eyebrow dot pills, `01 //` mono kickers, nested cards, cartoon product `<svg>`s) toward studio-grade websites built with verified free and open-source tools.

Compatible with **Claude Code**, **Cursor**, **Codex CLI**, **GitHub Copilot**, **Gemini CLI**, **Antigravity**, and any agent supporting the [Agent Skills](https://agentskills.io) specification.

---

## Before / After Preview

| Generic AI Output *(Without Skill)* | Intentional Design *(With `beautiful-frontend`)* |
|---|---|
| ![Before screenshot: default purple gradient, Inter font, and three emoji cards](docs/screenshots/before.png) | ![After screenshot: Full-bleed studio hardware photography on wet alpine basalt with sculptural Albert Sans typography](docs/screenshots/after.png) |
| *Default vibecoded output: `slate-950`, purple-to-blue gradient text, `Inter`, fake logo strip, and three identical emoji cards.* | *Redesigned with `beautiful-frontend`: Full-bleed macro hardware photography on wet alpine basalt, zero hero cards/eyebrow pills/mono kickers, sculptural `400`-weight `Albert Sans Variable` typography, interactive bottom-bar telemetry (`motion/react`), and unboxed `recharts` field data.* |

---

## Installation

### Option 1: Universal CLI (`npx skills`)

```bash
npx skills add <your-username>/beautiful-frontend
```

*(Replace `<your-username>` with the GitHub owner/org once published.)*

### Option 2: Copy Directly Into Your Agent's Skills Directory

Clone the repo and copy the `beautiful-frontend/` folder into either the **project** or **user (global)** skills path for your tool:

| Agent / Tool | Project Scope (Shared in Repo) | User / Global Scope (All Projects) |
|---|---|---|
| **Universal Cross-Agent Standard** | `.agents/skills/beautiful-frontend/` | `~/.agents/skills/beautiful-frontend/` |
| **Claude Code** | `.claude/skills/beautiful-frontend/` | `~/.claude/skills/beautiful-frontend/` |
| **Cursor** | `.cursor/skills/beautiful-frontend/` *(or `.agents/skills/`)* | `~/.cursor/skills/beautiful-frontend/` |
| **Codex CLI** | `.agents/skills/beautiful-frontend/` | `~/.agents/skills/beautiful-frontend/` |
| **GitHub Copilot** | `.github/skills/beautiful-frontend/` *(or `.agents/skills/`)* | `~/.copilot/skills/beautiful-frontend/` |

```bash
git clone https://github.com/<your-username>/beautiful-frontend.git
mkdir -p ~/.agents/skills
cp -r beautiful-frontend ~/.agents/skills/beautiful-frontend
```

### Recommended Companion Install: Impeccable

`beautiful-frontend` works standalone, and pairs directly with Paul Bakaus's **[Impeccable](https://github.com/pbakaus/impeccable)** (`Apache-2.0`). When Impeccable is installed, `beautiful-frontend` automatically defers to Impeccable's context-gathering (`init`/`teach`) and review (`critique`/`polish`) commands before shipping:

```bash
npx impeccable install
```

---

## Example Prompts

- *"Build me a portfolio site in an editorial style with scroll animations and deploy it to GitHub Pages."*
- *"Build a personal portfolio for a mechanical engineering student. Make it look designed, not AI-generated."*
- *"Add a scroll-triggered stats section with an animated bar chart to this existing page."*
- *"Redesign this dashboard so it feels sharp and cohesive without looking like stock Tailwind."*

---

## What the Skill Points To

Every recommended tool is open source or has a usable free tier (verified `2026-12-02`):

| Category | Resources Covered | Reference File |
|---|---|---|
| **Design Quality & Anti-Slop** | [Impeccable](https://github.com/pbakaus/impeccable), [Anthropic `frontend-design`](https://github.com/anthropics/skills), [taste-skill](https://github.com/Leonxlnx/taste-skill), [design-taste](https://github.com/h3nryprod01/design-taste), [Vercel Web Interface Guidelines](https://github.com/vercel-labs/web-interface-guidelines), physical-scene & hero-archetype rules, Gen-1 & Gen-2 anti-slop tables | [design-direction.md](references/design-direction.md) |
| **Component Registries** | [shadcn/ui](https://ui.shadcn.com) (MIT), [Magic UI](https://magicui.design) (MIT), [Aceternity UI](https://ui.aceternity.com) (Free core), [React Bits](https://reactbits.dev) (MIT), [21st.dev](https://21st.dev), [coss ui](https://coss.com/ui) (MIT registry), [Motion Primitives](https://motion-primitives.com) (MIT), [Cult UI](https://cult-ui.com) (MIT), [Kibo UI](https://kibo-ui.com) (MIT), [Animate UI](https://animate-ui.com) (MIT + Commons Clause) | [components.md](references/components.md) |
| **Animation & 3D** | Native CSS (`@starting-style`, `view()`, View Transitions), [Motion](https://motion.dev) (`motion`, MIT), [GSAP](https://gsap.com) (100% free Standard License incl. former Club plugins), [Lenis](https://lenis.dev) (MIT), [dotLottie](https://lottiefiles.com) (MIT), [Rive](https://rive.app) (MIT runtime), [Three.js](https://threejs.org) / [React Three Fiber](https://r3f.docs.pmnd.rs) (MIT), Emil Kowalski / Rauno Freiberg micro-craft | [animation.md](references/animation.md) |
| **Charts & Data Viz** | [shadcn/ui Charts](https://ui.shadcn.com/docs/components/chart) (MIT), [Recharts](https://recharts.org) (MIT), [Chart.js](https://www.chartjs.org) (MIT), [Observable Plot](https://observablehq.com/plot) (ISC), [D3.js](https://d3js.org) (ISC), [Apache ECharts](https://echarts.apache.org) (Apache-2.0), [uPlot](https://github.com/leeoniya/uPlot) (MIT), [visx](https://airbnb.io/visx) (MIT), [Tremor](https://tremor.so) (Apache-2.0) | [charts-and-data.md](references/charts-and-data.md) |
| **Typography, Media, Icons & Color** | [Fontshare](https://www.fontshare.com), [Fontsource](https://fontsource.org), [Google Fonts](https://fonts.google.com), [Unsplash](https://unsplash.com), [Pexels](https://www.pexels.com), [Lucide](https://lucide.dev), [Phosphor](https://phosphoricons.com), [Heroicons](https://heroicons.com), [Tabler](https://tabler.io/icons), [Iconify](https://iconify.design), [OKLCH Color Picker](https://oklch.com), [Radix Colors](https://www.radix-ui.com/colors), [Realtime Colors](https://www.realtimecolors.com), [Coolors](https://coolors.co), [tweakcn](https://tweakcn.com), [Haikei](https://haikei.app), [SVG Backgrounds](https://www.svgbackgrounds.com), [unDraw](https://undraw.co) | [assets.md](references/assets.md) |
| **Stack & Hosting** | Vite + React + Tailwind v4, Astro, Next.js, Plain HTML/CSS/JS; GitHub Pages (`deploy-pages@v5` + Node `24` LTS + `base` path & `404.html` guide), Cloudflare Workers (Static Assets), Cloudflare Pages, Netlify, Vercel | [stack-and-deploy.md](references/stack-and-deploy.md) |
| **Pre-Ship & Visual AI-Tell Audit** | WCAG AA contrast, `box-shadow` focus rings, mobile `100svh` & nav disclosure, `360px`/`768px`/`1280px`, `prefers-reduced-motion`, Open Graph, and 6-point visual AI-tell rejection gate | [quality-checklist.md](references/quality-checklist.md) |

---

## Repository Structure

```text
beautiful-frontend/
├── SKILL.md                      # Core workflow + progressive-disclosure routing
├── README.md                     # Human-facing documentation & installation
├── LICENSE                       # Apache-2.0 license
├── NOTICE.md                     # Upstream attribution (links only; zero copied code)
├── docs/
│   └── screenshots/
│       ├── before.png            # Default vibecoded output capture
│       └── after.png             # Redesigned output capture using this skill
└── references/
    ├── design-direction.md       # Physical scenes, hero archetypes, light/dark tokens, anti-slop
    ├── components.md             # Component registries, components.json & post-install hygiene
    ├── animation.md              # CSS-first, Motion, GSAP, Lenis, Lottie, Rive, Three.js, micro-craft
    ├── charts-and-data.md        # Charting libraries, token wiring, direct labeling, useInView
    ├── assets.md                 # Non-cliché fonts, 4-step media fallback, icons, OKLCH, SVGs
    ├── stack-and-deploy.md       # Stack selection, GitHub Pages workflow & gotchas
    └── quality-checklist.md      # Pre-ship accessibility, responsive, micro-craft & visual AI gate
```

---

## Contributing

Contributions that keep the resource list sharp, accurate, and free-first are welcome:

1. **Free or open source only:** Every suggested library, font foundry, or host must be open source or offer a genuinely usable free tier without bait-and-switch watermarks.
2. **Verify before adding:** Confirm the live URL, current package name, license, GitHub stars/commit activity, and one-line install command. Drop unmaintained libraries rather than letting dead links accumulate.
3. **Link, don't vendor:** Describe when to choose a tool and link to its repo/docs—never paste third-party skill text or component source code into this repo.
4. **Update the verification stamp:** Whenever you add, remove, or verify entries in a `references/*.md` file, update its `> Last verified: YYYY-MM-DD` header line.
5. **Keep `SKILL.md` lean:** `SKILL.md` must stay under 500 lines; put detailed comparisons and snippets in `references/` (adding a Table of Contents if any reference file exceeds 300 lines).

---

## License & Attribution

Licensed under the [Apache License, Version 2.0](./LICENSE). See [NOTICE.md](./NOTICE.md) for attribution of upstream agent-skill frameworks and design inspiration.
