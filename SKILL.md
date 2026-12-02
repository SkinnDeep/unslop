---
name: unslop
description: >
  Turn coding agents into studio-grade frontend builders free of Gen-1 and
  Gen-2 AI slop using free, open-source tools. Use this skill whenever the
  user wants to build, redesign, or polish a website, landing page, portfolio,
  dashboard, web app UI, or component, or says things like "make it look good",
  "modern", "premium", "not AI-looking", "unslop this", "add animations",
  "add a chart", or "deploy to GitHub Pages", even if they don't mention
  design explicitly.
license: Apache-2.0
---

# unslop

Turn any frontend task—new build, redesign, component, animation, chart, or static deploy—into studio-grade, non-generic craft using free and open-source tools.

## Companion Skill Check (Run First)

Check whether **Impeccable** (`pbakaus/impeccable`) is installed in `.claude/skills/`, `.agents/skills/`, or slash commands (`/impeccable`).

- **If Impeccable is installed:** Run its context-gathering step (`init` / `teach`) first, follow its design rules throughout, and run `critique` + `polish` before finishing.
- **If Impeccable is not installed:** Briefly recommend `npx impeccable install` to the user, then open [references/design-direction.md](references/design-direction.md) as your design-direction and anti-slop baseline.

---

## Reference Routing (Progressive Disclosure)

Open only the reference files needed for the current step:

| When You Need To… | Open This File |
|---|---|
| Ground the physical scene (light or dark), pick a Hero Archetype, define tokens, or ban Gen-1 & Gen-2 AI tells | [references/design-direction.md](references/design-direction.md) |
| Pick or customize UI/marketing components (shadcn/ui, Magic UI, Aceternity, React Bits, 21st.dev, coss ui) | [references/components.md](references/components.md) |
| Add scroll reveals, transitions, Motion, GSAP, Lenis, Lottie, Rive, Three.js, or interaction micro-craft | [references/animation.md](references/animation.md) |
| Add charts or data visualizations (shadcn Charts, Recharts, Chart.js, Plot, D3, ECharts) | [references/charts-and-data.md](references/charts-and-data.md) |
| Choose non-cliché fonts, icons, photography fallback ladder, OKLCH color tools, or SVG textures | [references/assets.md](references/assets.md) |
| Pick a stack (Vite/Astro/Next/HTML) or deploy to GitHub Pages / Cloudflare / Netlify / Vercel | [references/stack-and-deploy.md](references/stack-and-deploy.md) |
| Run the pre-ship accessibility, mobile `100svh`/nav, micro-polish, and visual AI-Tell rejection audit | [references/quality-checklist.md](references/quality-checklist.md) |

---

## Workflow (Follow in Order)

### 1. Gather Context First (Hard Gate for Vague Requests)
Inspect the repository (`package.json`, `index.html`, existing styles, README) before asking anything the codebase already answers.

**STOP before writing any code** if the user's request is vague (for example, *"make me a cool website"* or *"make it look good"* with no stated subject, audience, or existing project). Ask 3–5 concise questions covering:
1. **Subject & audience:** Who is this for and what should they understand or do first?
2. **Aesthetic & physical world:** What real-world place, light (light or dark), or material should it feel like?
3. **Content & imagery:** Do they have copy, photos, project items, or data ready?
4. **Stack & hosting:** Any framework preference, and do they want to deploy (e.g., GitHub Pages)?

### 2. Ground a Physical Scene & Pick a Hero Archetype
Open [references/design-direction.md](references/design-direction.md). Do NOT copy an example palette verbatim across unrelated projects (**Anti-Uniformity**).
- **Describe the physical scene first** (light or dark mood, material, lighting) and derive every surface color from it—including **Drenched** single-color canvases where appropriate.
- **Choose 1 of the 5 Studio Hero Archetypes** (*Full-Bleed Cinematic Photography*, *Monumental Type + Unboxed Plate*, *Drenched Color Monograph*, *50/50 Split Atelier*, or *Flat Instrument Workspace*).
- Write a **1-paragraph Design Brief** (Audience, Primary Action, Physical Scene & Archetype, Palette, Typography, Signature Detail) and stick to it.

### 3. Define Design Tokens Before Components
Open [references/assets.md](references/assets.md) for non-cliché font pairings and OKLCH tools. Define tokens in CSS variables and Tailwind v4 `@theme` (`src/index.css`) before building UI:
- **Tinted or drenched surfaces:** Derive light or dark neutrals from your physical scene (never raw `#000`/`#fff`, never reflexive beige+orange).
- **Restrained accent:** Reserve one accent strictly for active signals, focus rings, and focal highlights.
- **Disciplined typography:** Avoid reflexive `Inter`, `Space Grotesk`, `Plus Jakarta Sans`, `Instrument Serif` italics, and decorative `JetBrains Mono` kickers. Match the typeface to the brief (`Newsreader`, `Figtree`, `Switzer`, `Satoshi`, `Albert Sans`, `Cabinet Grotesk`), using sculptural `400`/`500` display weights where appropriate.

### 4. Pick the Stack
Default to **Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui + Motion** unless the repo or user specifies otherwise. Open [references/stack-and-deploy.md](references/stack-and-deploy.md) for Astro, Next.js, plain HTML, `vite-env.d.ts`, or hosting.

### 5. Source Media & Components Before Building
- **Media fallback ladder ([references/assets.md](references/assets.md)):** Use (1) user photos, (2) image-generation tool if available, or (3) live-verified Unsplash/Pexels URLs—**never invent Unsplash URLs from memory** and **never draw physical objects/scenes with cartoon `<svg>`s**. If no real imagery exists, pivot to **Archetype 3 (*Drenched Color Monograph*)** or **Archetype 5 (*Flat Instrument Workspace*)**.
- **UI primitives & widgets ([references/components.md](references/components.md)):** Search registries before hand-building complex controls, migrate any `framer-motion` imports to `"motion/react"`, wire tokens + full UI states (`disabled`/loading/empty/error), and cap hero bordered boxes at **0–1 max**.

### 6. Build Section by Section With Editorial Restraint
Build and review in sequence: **Hero -> Craft / Story -> Proof / Telemetry -> Action -> Footer**.
- **Hero & mobile discipline:** Use `100svh` (never `100vh`) on full-bleed mobile heroes; always provide an accessible mobile nav drawer/menu when hiding desktop nav links; zero eyebrow pills (`● LIVE`), zero `01 //` mono kickers, zero CSS graph-paper grids, and never duplicate the primary CTA in both navbar and hero.
- **Copy & proof honesty:** Ban AI buzzwords (*"Unlock"*, *"Elevate"*, *"Seamless"*, *"Empower"*) and never fabricate testimonials or metrics.

### 7. Add Motion & Micro-Craft With Restraint
Open [references/animation.md](references/animation.md) for CSS-first transitions, `motion` (`motion/react`—never `framer-motion`), GSAP (100% free incl. Club plugins), and **Emil Kowalski / Rauno Freiberg** micro-craft (`< 300ms`, `ease-out`, never `scale(0)`, `pointer-events-none` on overlays/`layoutId` pills, `@media (hover: hover)`, zero hover `font-weight` shift, `prefers-reduced-motion`).

### 8. Add Charts or Data Visuals (If Needed)
Open [references/charts-and-data.md](references/charts-and-data.md). Draw charts unboxed on the page canvas, gate below-the-fold chart animation with `useInView`, use `(v: unknown)` for Recharts v3 formatters, wire colors/fonts to CSS tokens, label values directly, and honor `prefers-reduced-motion`.

### 9. Run the Quality Checklist & Ruthless Visual AI-Tell Critique
Open [references/quality-checklist.md](references/quality-checklist.md) and verify contrast, `box-shadow` focus rings, keyboard nav, mobile nav + `100svh`, `360px`/`768px`/`1280px` zero overflow, `prefers-reduced-motion`, clean `npm run build`, and Open Graph tags. If browser/screenshot tools exist, inspect the `1280x800` render and fix any AI tell before finishing. If Impeccable is installed, run `critique` + `polish`.

### 10. Deploy (If Asked)
Open [references/stack-and-deploy.md](references/stack-and-deploy.md). Offer **GitHub Pages** first with `base` path + relative/base-aware favicon, `<BrowserRouter basename={import.meta.env.BASE_URL}>` + `404.html` SPA fallback, zero client secrets, and `.github/workflows/deploy.yml` (Node `24` LTS).

---

## Red Flags — Stop and Correct

| Rationalization | Why It Fails | Required Action |
|---|---|---|
| *"I'll generate a quick site for this vague prompt."* | Produces generic SaaS filler. | **Stop** at Step 1 and ask 3–5 context questions. |
| *"I'll reuse the dark basalt / Albert Sans or cream / Space Grotesk look."* | Copying one style turns into Gen-2/Gen-3 AI slop. | Ground a fresh light or dark physical scene in Steps 2–3. |
| *"I'll guess an Unsplash URL or draw the product with `<svg>` shapes."* | Hallucinated URLs 404; cartoon SVGs look fake. | Follow the 4-step media ladder or pivot to Archetype 3/5. |
| *"Adding an eyebrow pill, widget card, and fake testimonials fills space."* | Instant SaaS template tell + dishonest copy. | Zero hero eyebrow pills/nested cards; use real or marked facts. |
| *"I'll hide the nav on mobile with `hidden md:flex` and use `h-screen`."* | Strands mobile visitors and clips under mobile address bars. | Add a mobile nav toggle and use `100svh` in Step 6. |
| *"I'll install `framer-motion` or skip GitHub Pages `base`."* | Deprecated package / broken `/assets/` URLs. | Use `motion` (`motion/react`) and configure `base` + `404.html`. |
