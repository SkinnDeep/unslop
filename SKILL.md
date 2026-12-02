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

Turn any frontend task—new build, redesign, component, animation, chart, or static deploy—into intentional, non-generic craft using free and open-source tools.

## Companion Skill Check (Run First)

Check whether **Impeccable** (`pbakaus/impeccable`) is installed in the workspace or global skills directories (`.claude/skills/`, `.agents/skills/`, or slash commands such as `/impeccable`).

- **If Impeccable is installed:** Run its context-gathering step (`init` / `teach`) first, follow its design rules throughout, and run `critique` + `polish` before finishing.
- **If Impeccable is not installed:** Briefly recommend `npx impeccable install` to the user, then open [references/design-direction.md](references/design-direction.md) and use it as your design-direction and anti-slop fallback.

---

## Reference Routing (Progressive Disclosure)

Open only the reference files needed for the current step—do not load every guide upfront:

| When You Need To… | Open This File |
|---|---|
| Choose a named aesthetic, write a design brief, define tokens, or check anti-slop rules | [references/design-direction.md](references/design-direction.md) |
| Pick or customize UI/marketing components (shadcn/ui, Magic UI, Aceternity, React Bits, 21st.dev, coss ui) | [references/components.md](references/components.md) |
| Add scroll reveals, transitions, Motion, GSAP, Lenis, Lottie, Rive, or 3D | [references/animation.md](references/animation.md) |
| Add charts or data visualizations (shadcn Charts, Recharts, Chart.js, Plot, D3, ECharts) | [references/charts-and-data.md](references/charts-and-data.md) |
| Choose font pairings, icons, photography, OKLCH color tools, or SVG backgrounds | [references/assets.md](references/assets.md) |
| Pick a stack (Vite/Astro/Next/HTML) or deploy to GitHub Pages / Cloudflare / Netlify / Vercel | [references/stack-and-deploy.md](references/stack-and-deploy.md) |
| Run the final pre-ship accessibility, responsive, performance, and OG audit | [references/quality-checklist.md](references/quality-checklist.md) |

---

## Workflow (Follow in Order)

### 1. Gather Context First (Hard Gate for Vague Requests)
Inspect the repository (`package.json`, `index.html`, existing styles, README) before asking anything the codebase already answers.

**STOP before writing any code** if the user's request is vague (for example, *"make me a cool website"* or *"make it look good"* with no stated subject, audience, or existing project). Ask 3–5 concise questions covering:
1. **Subject & audience:** Who is this for and what should they understand or do first?
2. **Aesthetic & tone:** Any visual direction (editorial, Swiss/industrial, dark technical, warm organic, brutalist) or brands they admire?
3. **Content & assets:** Do they have copy, project items, photos, or data ready?
4. **Stack & hosting:** Any framework preference, and do they want to deploy (e.g., GitHub Pages)?

If Impeccable is installed, run its context step here instead of inventing your own questionnaire.

### 2. Choose a Named Aesthetic Direction
Open [references/design-direction.md](references/design-direction.md). Pick **one** named aesthetic (such as *Editorial Magazine*, *Swiss / Industrial Minimal*, *Warm Organic*, *Dark Technical / Instrument*, *Brutalist / Zine*, *Soft Tactile*, or *Retro-Futurist*).

Write down a **1-paragraph Design Brief** (Audience, Primary Action, Named Aesthetic, Color Mood, Typography Pairing, Signature Detail) and commit to it for the entire build.

### 3. Define Design Tokens Before Components
Open [references/assets.md](references/assets.md) for font pairings and OKLCH palette tools. Define all tokens in CSS variables and Tailwind v4 `@theme` (`src/index.css`) **before** building sections or adding components:
- **Tinted neutrals:** Mix 1–3% of your primary hue into backgrounds, borders, and ink (never raw `#000`/`#fff` or uncustomized gray).
- **Single confident accent:** One primary accent color with clear contrast (`--color-accent` + `--color-accent-ink`).
- **Typography roles:** One distinctive `--font-display` + one readable `--font-sans` (plus `--font-mono` if technical). Never default to Inter, Roboto, or `system-ui` alone.
- **Scale & rhythm:** Fluid display `clamp(...)`, spacing scale, intentional `--radius-*`, hairline borders/shadows, and shared motion durations/easing.

### 4. Pick the Stack
Default to **Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui + Motion** unless the existing repo or user says otherwise. Open [references/stack-and-deploy.md](references/stack-and-deploy.md) if choosing Astro (content/blogs), Next.js (only when server features are required), or plain HTML/CSS/JS.

### 5. Source Before Building
Open [references/components.md](references/components.md). Search **shadcn/ui**, **Magic UI**, **Aceternity UI** (sparingly), **React Bits**, **21st.dev**, or **coss ui** / **Motion Primitives** / **Kibo UI** before hand-coding complex widgets (tables, dialogs, forms, navbars, hero effects).

Immediately customize any pulled component's radius, borders, colors, and typography to match your tokens—never ship stock shadcn styling unchanged.

### 6. Build Section by Section
Build and review in sequence: **Hero -> Features / Work -> Proof / Detail -> CTA -> Footer**.
- Vary section rhythm (full-bleed, asymmetric split, dense index/grid, quiet editorial band) rather than repeating 3-column icon cards.
- Write concrete, domain-specific copy (no lorem ipsum, no *"Unlock the power of..."* filler, no emoji icons).

### 7. Add Motion With Restraint
Open [references/animation.md](references/animation.md) whenever adding transitions, scroll reveals, or interactive physics.
- Prefer native CSS (`@starting-style`, scroll-driven `view()`, View Transitions) when sufficient; use **`motion`** (`import { motion, MotionConfig } from "motion/react"`—never `framer-motion`) for React or **GSAP** (100% free incl. Club plugins) for complex scroll timelines.
- Animate `transform`, `opacity`, and `clip-path` only; honor `prefers-reduced-motion`; deliver **one** memorable signature motion idea instead of animating everything.

### 8. Add Charts or Data Visuals (If Needed)
Open [references/charts-and-data.md](references/charts-and-data.md) whenever visualizing data.
- Default to **shadcn/ui Charts / Recharts** (React) or **Chart.js** (static/Astro/HTML), or **Observable Plot / D3 / ECharts / uPlot** for specialized needs.
- Wire chart colors and fonts to your CSS tokens, label data directly instead of relying on detached legends, avoid rainbow palettes, and honor `prefers-reduced-motion`.

### 9. Run the Quality Checklist & Companion Critique
Open [references/quality-checklist.md](references/quality-checklist.md) and verify:
- Contrast (WCAG AA), visible `:focus-visible` states, keyboard nav, and `alt` text.
- Zero horizontal overflow at `360px`, `768px`, and `1280px`.
- `prefers-reduced-motion`, font `swap`, sized/lazy images, clean `npm run build`, zero dead links/console errors, and Open Graph tags.
- If **Impeccable** is installed, run `critique` and `polish` and resolve P0/P1 findings.

### 10. Deploy (If Asked)
Open [references/stack-and-deploy.md](references/stack-and-deploy.md). Offer **GitHub Pages** first as the free default:
- Configure the project's `base` path (`vite.config.ts` `base: "/<repo>/"`, Astro `site`/`base`, Next.js `output: "export"` + `basePath` + `images: { unoptimized: true }` + `.nojekyll`).
- Add SPA `404.html` fallback (or hash routing) and `.github/workflows/deploy.yml` using `actions/configure-pages@v5`, `actions/upload-pages-artifact@v3`, and `actions/deploy-pages@v5`.
- Verify `dist/index.html` asset paths match the repo subpath and confirm zero secrets exist in client code.

---

## Red Flags — Stop and Correct

| Rationalization | Why It Fails | Required Action |
|---|---|---|
| *"I'll just generate a landing page for this vague prompt and let them edit it."* | Produces generic SaaS filler with wrong audience and tone. | **Stop** at Step 1 and ask 3–5 context questions. |
| *"Inter + slate + indigo looks clean enough to start."* | Defaults become final output; triggers instant "AI slop" look. | Choose a named aesthetic and non-Inter font pairing in Steps 2–3. |
| *"Default shadcn cards/buttons are fine."* | Unmodified shadcn reads as an unbranded prototype. | Override tokens (`--radius`, `--color-*`, fonts) in Step 3 & Step 5. |
| *"I'll install `framer-motion` from memory."* | Deprecated package name. | Install `motion` and import from `"motion/react"`. |
| *"I'll skip GitHub Pages `base` config—they can add it later."* | All JS/CSS assets 404 on `<user>.github.io/<repo>/`. | Configure `base` and `404.html` fallback in Step 10. |
