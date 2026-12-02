---
name: beautiful-frontend
description: >
  Build beautiful, distinctive, non-generic websites and web UIs with free
  libraries. Use this skill whenever the user wants to build, redesign, or
  polish a website, landing page, portfolio, dashboard, web app UI, or
  component, or says things like "make it look good", "modern", "premium",
  "not AI-looking", "add animations", "add a chart", or "deploy to GitHub
  Pages", even if they don't mention design explicitly.
license: Apache-2.0
---

# Beautiful Frontend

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
| Ground the physical scene, pick a Hero Archetype, define tokens, or ban Gen-1 & Gen-2 AI tells | [references/design-direction.md](references/design-direction.md) |
| Pick or customize UI/marketing components (shadcn/ui, Magic UI, Aceternity, React Bits, 21st.dev, coss ui) | [references/components.md](references/components.md) |
| Add scroll reveals, transitions, Motion, GSAP, Lenis, Lottie, Rive, Three.js, or interaction micro-craft | [references/animation.md](references/animation.md) |
| Add charts or data visualizations (shadcn Charts, Recharts, Chart.js, Plot, D3, ECharts) | [references/charts-and-data.md](references/charts-and-data.md) |
| Choose non-cliché fonts, icons, real/generated photography, OKLCH color tools, or SVG assets | [references/assets.md](references/assets.md) |
| Pick a stack (Vite/Astro/Next/HTML) or deploy to GitHub Pages / Cloudflare / Netlify / Vercel | [references/stack-and-deploy.md](references/stack-and-deploy.md) |
| Run the pre-ship accessibility, responsive, micro-polish, and visual AI-Tell rejection audit | [references/quality-checklist.md](references/quality-checklist.md) |

---

## Workflow (Follow in Order)

### 1. Gather Context First (Hard Gate for Vague Requests)
Inspect the repository (`package.json`, `index.html`, existing styles, README) before asking anything the codebase already answers.

**STOP before writing any code** if the user's request is vague (for example, *"make me a cool website"* or *"make it look good"* with no stated subject, audience, or existing project). Ask 3–5 concise questions covering:
1. **Subject & audience:** Who is this for and what should they understand or do first?
2. **Aesthetic & physical world:** What real-world place, material, or brand tone should it feel like?
3. **Content & imagery:** Do they have copy, photos, project items, or data ready?
4. **Stack & hosting:** Any framework preference, and do they want to deploy (e.g., GitHub Pages)?

### 2. Ground a Physical Scene & Pick a Hero Archetype
Open [references/design-direction.md](references/design-direction.md). Do NOT start from an abstract label or an AI palette cliché.
- **Describe the physical scene first** (lighting, surface material, time of day, user posture) and derive light/dark mode and surface colors from it—including **Drenched** single-color canvases where appropriate.
- **Choose 1 of the 5 Studio Hero Archetypes** (*Full-Bleed Cinematic Photography*, *Monumental Type + Unboxed Plate*, *Drenched Color Monograph*, *50/50 Split Atelier*, or *Flat Instrument Workspace*).
- Write a **1-paragraph Design Brief** (Audience, Primary Action, Physical Scene & Archetype, Palette, Typography, Signature Detail) and stick to it.

### 3. Define Design Tokens Before Components
Open [references/assets.md](references/assets.md) for non-cliché font pairings, photography rules, and OKLCH tools. Define tokens in CSS variables and Tailwind v4 `@theme` (`src/index.css`) before building UI:
- **Tinted or drenched surfaces:** Derive neutrals from your physical scene (never raw `#000`/`#fff` or reflexive beige+orange).
- **Restrained accent:** Use one confident accent strictly for active signals, focus rings, and focal highlights—not giant colored slabs everywhere.
- **Single-voice or disciplined typography:** Avoid reflexive `Inter`, `Space Grotesk`, `Plus Jakarta Sans`, `Instrument Serif` italics, and decorative `JetBrains Mono` kickers. Prefer studio-grade variable faces (`Albert Sans`, `Switzer`, `Satoshi`, `Newsreader`, `Cabinet Grotesk`) with sculptural `400`/`500` display weights.

### 4. Pick the Stack
Default to **Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui + Motion** unless the repo or user specifies otherwise. Open [references/stack-and-deploy.md](references/stack-and-deploy.md) for Astro, Next.js, plain HTML, or hosting.

### 5. Source Media & Components Before Building
- **Physical products, people, or places:** Open [references/assets.md](references/assets.md). Use real photography, Unsplash/Pexels editorial shots, or an image-generation tool—NEVER draw physical products or scenes with hand-coded `<svg>` clip-art.
- **UI primitives & widgets:** Open [references/components.md](references/components.md). Search registries before hand-building complex controls, customize tokens immediately, and keep hero bordered boxes at **0–1 max** (no nested cards).

### 6. Build Section by Section With Editorial Restraint
Build and review in sequence: **Hero -> Craft / Story -> Proof / Telemetry -> Action -> Footer**.
- **Hero discipline:** Zero eyebrow pill badges (`● LIVE`), zero `01 //` mono kickers, zero CSS graph-paper backgrounds, and never duplicate the same primary CTA button in both navbar and hero.
- Vary section density and structure (full-bleed imagery, unboxed typography, hairline tables) rather than repeating boxed grids.

### 7. Add Motion & Micro-Craft With Restraint
Open [references/animation.md](references/animation.md) for CSS-first transitions, `motion` (`motion/react`—never `framer-motion`), GSAP (100% free incl. Club plugins), and **Emil Kowalski / Rauno Freiberg** micro-craft rules:
- UI transitions `< 300ms` with `ease-out` (never `ease-in`); never `scale(0)` (use `0.94–0.98`); add `pointer-events-none` on animated indicators/overlays; never shift `font-weight` on hover; honor `prefers-reduced-motion`.

### 8. Add Charts or Data Visuals (If Needed)
Open [references/charts-and-data.md](references/charts-and-data.md). Draw charts unboxed on the page canvas whenever possible, wire colors/fonts to CSS tokens, label values directly (no detached legend), skip rainbow palettes, and honor `prefers-reduced-motion`.

### 9. Run the Quality Checklist & Ruthless Visual AI-Tell Critique
Open [references/quality-checklist.md](references/quality-checklist.md) and verify:
- Contrast, `box-shadow` focus rings, keyboard nav, `360px`/`768px`/`1280px` zero overflow, `prefers-reduced-motion`, clean `npm run build`, and Open Graph tags.
- **Visual Squint & AI-Tell Gate:** When browser preview/screenshot tools exist, inspect the rendered `1280x800` view and reject/fix immediately if any Gen-1 or Gen-2 AI tell, cardocalypse, duplicate CTA, or cartoon SVG appears. If Impeccable is installed, run `critique` + `polish`.

### 10. Deploy (If Asked)
Open [references/stack-and-deploy.md](references/stack-and-deploy.md). Offer **GitHub Pages** first with `base` path configured, SPA `404.html` fallback, zero client secrets, and `.github/workflows/deploy.yml`.

---

## Red Flags — Stop and Correct

| Rationalization | Why It Fails | Required Action |
|---|---|---|
| *"I'll generate a quick site for this vague prompt."* | Produces generic SaaS filler. | **Stop** at Step 1 and ask 3–5 context questions. |
| *"Beige + orange + Space Grotesk + mono `01 //` kickers looks modern."* | Textbook **Gen-2 AI slop**. | Ground a physical scene and pick a non-cliché palette/font in Steps 2–3. |
| *"I'll draw the hardware/scene with inline `<svg>` shapes."* | Looks like stiff clip-art instead of a real brand. | Use real/Unsplash/generated photography in Step 5. |
| *"Adding an eyebrow pill, floating widget card, and 3-stat strip fills the hero nicely."* | Instant SaaS template tell + cardocalypse. | Pick one Studio Hero Archetype (0–1 hero boxes max) in Steps 2 & 6. |
| *"I'll put the same bright CTA button in both the navbar and hero."* | Screams conversion template. | Keep navbar action quiet or distinct in Step 6. |
| *"I'll install `framer-motion` or skip GitHub Pages `base`."* | Deprecated package / broken `/assets/` URLs. | Use `motion` (`motion/react`) and configure `base` + `404.html`. |
