# Design Direction, Studio Archetypes & Anti-Slop Rules

> Last verified: 2026-12-02

Use this file when **Impeccable** is not installed, or whenever grounding a physical scene, selecting a hero composition archetype, defining design tokens, or stripping Gen-1 and Gen-2 AI tells.

---

## Companion Design-Quality Skills & Craft References

Defer to installed companion skills first rather than reinventing their rules:

| Resource | Repository & Site | License & Status | When to Choose | Install / Link |
|---|---|---|---|---|
| **Impeccable** | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) · [impeccable.style](https://impeccable.style) | Apache-2.0 · ~110k+ stars · Active | Primary design-quality layer (`init`, `teach`, `document`, `shape`, `critique`, `audit`, `polish`). | `npx impeccable install` |
| **Anthropic `frontend-design`** | [anthropics/skills](https://github.com/anthropics/skills) (`skills/frontend-design/`) | Apache-2.0 / Anthropic terms · Active | Lighter fallback when Impeccable is absent; strong subject grounding. | `npx skills add anthropics/skills --skill frontend-design` |
| **taste-skill** | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | MIT · Active | Strict Gen-1/Gen-2 AI-tell bans, layout variance dials, and hero composition discipline. | `npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"` |
| **design-taste** | [h3nryprod01/design-taste](https://github.com/h3nryprod01/design-taste) | Mixed permissive (MIT + `NOTICE`) · Active | Synthesizes Impeccable, Emil Kowalski's motion/craft rules, and `taste-skill`. | `npx skills add h3nryprod01/design-taste` |
| **Vercel Web Interface Guidelines** | [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | MIT · Active | Micro-UI, focus ring, input, and touch-craft guidelines (Rauno Freiberg lineage). | Inspect repo or install via `vercel-labs/agent-skills` |

**Study real human craft before inventing layouts:** browse [SiteInspire](https://siteinspire.com), [Minimal Gallery](https://minimal.gallery), [Curated Design](https://curated.design), and [Recent (formerly Godly)](https://recent.design) to calibrate typography restraint, whitespace, and photography framing.

---

## Step 1: Ground a Physical Scene (Light OR Dark From Reality)

AI templates pick light/dark mode and colors from statistical habits (`slate-950` + purple, or `#faf7f2` + orange). Human art directors start from a **physical place, lighting condition, and material**—and never repeat one example theme across unrelated projects (**Anti-Uniformity Rule**):

- *Wrong:* "Dark technical theme with slate background and orange accent."
- *Right (Light):* "Sunlit limestone & unbleached linen ceramic studio—chalky stone canvas (`oklch(0.962 0.006 88)`), deep iron-oxide ink, forest-pine accent (`oklch(0.39 0.08 152)`), zero drop shadows."
- *Right (Dark):* "Wet alpine basalt ridge at dusk before a squall—deep damp stone (`oklch(0.115 0.006 245)`), frost-white ink, mist silver secondary text, and a single tiny rescue-orange signal pin."

Use **Drenched** surfaces (deep forest, wet basalt, oxblood, chalk limestone, brushed slate) when the brand supports it—most real brands live in a physical material, not sterile `#ffffff` or `#020617`. Never copy either example palette or typeface verbatim across unrelated projects; derive fresh tokens from the user's subject.

---

## Step 2: Choose 1 Studio Hero Composition Archetype

Never default to the tired SaaS skeleton (*left eyebrow pill + bold headline + 2 buttons + 3-stat strip + right floating simulator card*). Pick **one** studio archetype below:

| Hero Archetype | Visual Structure | Box Budget | Best Fit |
|---|---|---|---|
| **1. Full-Bleed Cinematic Photography** | Edge-to-edge macro or environmental photo (`100svh`) with directional shadow scrim (`pointer-events-none`) behind left/lower typography. Sculptural `400`/`500` headline, 1 calm sentence, 1 primary action, borderless bottom hairline metadata strip. | **0 boxes** in hero | Hardware, wearables, architecture, outdoor gear, hospitality |
| **2. Monumental Type + Unboxed Plate** | Giant viewport-spanning headline (`clamp(3.5rem, 8vw, 7.5rem)`) paired asymmetrically with a single unboxed portrait/product photograph breaking the margin. | **0–1 boxes** | Portfolios, design studios, editorial launches, fashion |
| **3. Drenched Color Monograph** | Entire viewport drenched in one confident light or dark brand surface color; hierarchy relies strictly on typography scale, `1px` hairlines, and generous negative space. | **0 boxes** | Literary publications, studios, portfolios without photos, essays |
| **4. 50/50 Split Atelier** | Half-viewport full-bleed photograph or video loop edge-to-edge on one side; quiet centered or bottom-anchored editorial column on the other with a single CTA. | **0 boxes** | Artisan goods, audio/industrial products, studio bookings |
| **5. Flat Instrument Workspace** | Full-bleed crisp hairline grid dividing workspace panes (`1px` borders, zero drop shadows, zero nested cards). | Flat panes only (never card-in-card) | Genuine SaaS web apps, telemetry tools, CAD/developer dashboards |

Write your **1-paragraph Design Brief** containing: **Audience**, **Primary Action**, **Physical Scene & Hero Archetype**, **Color Strategy**, **Typography**, and **Signature Detail**.

---

## Step 3: Design Tokens First (Light & Dark Examples)

Define tokens in CSS variables and Tailwind v4 `@theme` (`src/index.css`) before building components. Choose light or dark from your physical scene:

```css
/* Example A — Light Physical Scene: Sunlit Limestone & Linen Workshop */
@import "tailwindcss";

@theme {
  --color-bg: oklch(0.962 0.006 88);
  --color-surface: oklch(0.985 0.004 88);
  --color-ink: oklch(0.19 0.012 65);
  --color-ink-muted: oklch(0.47 0.012 70);
  --color-border: oklch(0.19 0.012 65 / 0.14);
  --color-accent: oklch(0.39 0.08 152);
  --color-accent-ink: oklch(0.98 0.004 88);
  --font-display: "Newsreader Variable", Georgia, serif;
  --font-sans: "Figtree Variable", system-ui, sans-serif;
}
```

```css
/* Example B — Dark Physical Scene: Wet Alpine Basalt Ridge */
@import "tailwindcss";

@theme {
  --color-bg: oklch(0.115 0.006 245);
  --color-surface: oklch(0.15 0.007 245);
  --color-ink: oklch(0.96 0.003 245);
  --color-ink-muted: oklch(0.67 0.006 245);
  --color-border: oklch(0.96 0.003 245 / 0.13);
  --color-accent: oklch(0.62 0.19 28);
  --color-accent-ink: oklch(0.98 0.003 245);
  --font-display: "Albert Sans Variable", system-ui, sans-serif;
  --font-sans: "Albert Sans Variable", system-ui, sans-serif;
}
```

---

## Anti-Slop Rules: Gen-1, Gen-2 & Copywriting Tells

Avoiding purple gradients isn't enough—2025/2026 LLMs pivot to **Gen-2 AI slop** (cream + terracotta + `Space Grotesk` + eyebrow dot pills + boxed widget cards). Ban **all three** lists below unless a user's existing brand explicitly requires an item.

### Gen-1 AI Slop (2023–2024)
| Avoid | Why It Fails | Do This Instead |
|---|---|---|
| **Purple-to-blue gradients & glowing radial blobs** | Immediate uncustomized LLM template tell. | Derive surfaces from a physical scene with flat or photographic lighting. |
| **`Inter`, `Roboto`, or `system-ui` alone** | Zero typographic voice. | Use a distinctive variable face (`Newsreader`, `Figtree`, `Switzer`, `Albert Sans`, `Cabinet Grotesk`). |
| **3-column emoji/icon cards & fake logo strips** | Monotonous rhythm and fabricated credibility. | Alternate full-bleed photography, hairline ledgers, and real quantified data. |

### Gen-2 AI Slop (2025–2026)
| Avoid | Why It Fails | Do This Instead |
|---|---|---|
| **Reflexive beige/cream + terracotta/orange (or cloning wet basalt verbatim)** | Repeating one escape-hatch palette creates a uniform AI house style. | Ground palette in the actual physical world of the product (limestone+pine, basalt, oxblood, slate). |
| **`Space Grotesk`, `Plus Jakarta Sans`, `Instrument Serif` italics, & `JetBrains Mono` kickers** | Overused across millions of AI outputs. | Pick overlooked studio faces with sculptural `400`/`500` display weights. |
| **Floating eyebrow pills (`● LIVE`, `✨ New`) & `01 // SECTION` mono kickers** | Extra visual stop before the headline; pure template decoration. | Start cleanly with the headline, or place quiet borderless metadata at the page edge/footer. |
| **CSS graph-paper / dot-grid hero backgrounds** | Screams "coding agent engineering theme". | Use clean negative space or real studio photography. |
| **SaaS Hero Cliché (left text + 3-stat strip + right boxed widget card)** | Predictable boxed wireframe masquerading as design. | Pick one of the 5 Studio Hero Archetypes (`0–1` hero boxes max). |
| **Cardocalypse (cards inside cards) & duplicate navbar/hero CTAs** | Collapses hierarchy and feels conversion-thirsty. | Put content directly on the canvas with `1px` hairlines; keep navbar action quiet if hero has a primary button. |
| **Hand-coded `<svg>` clip-art for physical products or scenes** | Looks like amateur vector shapes pretending to be hardware/nature. | Follow the 4-step media ladder in [assets.md](assets.md); pivot to Archetype 3 or 5 when no real imagery exists. |

### Copywriting & Social Proof Honesty
- **Ban AI buzzword copy:** Never write *"Unlock the power of..."*, *"Elevate your..."*, *"Seamless"*, *"Empower"*, *"Next-gen"*, *"Crafted with precision"*, or *"Built for modern teams"*. Use concrete nouns, real dimensions, real materials, and plain verbs.
- **Ban fabricated social proof:** Never invent fake customer quotes (*"Sarah Chen, VP at ApexFlow"*), fake logos, or made-up metrics (*"10,000+ users"*, `"99.99% uptime"`). Omit quotes unless provided by the user, or mark `[Replace with client quote]` clearly.
