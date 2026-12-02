# Design Direction & Anti-Slop Fallback

> Last verified: 2026-12-01

Use this file when **Impeccable** is not installed, or when choosing a named aesthetic direction and defining design tokens before writing UI code.

---

## Companion Design-Quality Skills (Defer Here First)

If an upstream design-quality skill is installed, defer to its context-gathering and critique commands instead of duplicating them:

| Skill | Repository & Site | License & Status | When to Choose | Install Hint |
|---|---|---|---|---|
| **Impeccable** | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) · [impeccable.style](https://impeccable.style) | Apache-2.0 · ~110k+ stars · Active | Primary design-quality layer. Provides `init` (`teach`), `document`, `shape`, `critique`, `audit`, `polish`, `bolder`, `quieter`, `animate`, `distill`. | `npx impeccable install` |
| **Anthropic `frontend-design`** | [anthropics/skills](https://github.com/anthropics/skills) (`skills/frontend-design/`) | Apache-2.0 / Anthropic repo terms · Active | Lighter fallback when Impeccable is absent; strong subject-matter grounding. | `npx skills add anthropics/skills --skill frontend-design` |
| **design-taste** | [h3nryprod01/design-taste](https://github.com/h3nryprod01/design-taste) | Mixed permissive (MIT + per-file `NOTICE`) · Active | Synthesizes Impeccable, `emilkowalski/skill`, and `leonxlnx/taste-skill` for motion physics and micro-craft. | `npx skills add h3nryprod01/design-taste` |

**Integration rule:**
- If Impeccable is installed, run `/impeccable init` (or `teach`) to establish `PRODUCT.md`/`DESIGN.md` before designing, and run `critique` + `polish` before finishing.
- If Impeccable is not installed, recommend `npx impeccable install` to the user once, then follow this file as your design-direction baseline.

---

## Step 1: Write a One-Paragraph Design Brief

Before creating files or installing component libraries, commit to a concrete design brief in your plan or working notes. A vague prompt like "make it modern" always collapses to generic defaults; a written brief creates an objective bar to check every color, font, and layout decision against.

Include these 6 required elements in one short paragraph:
1. **Audience:** Who uses or reads this page and what they already care about.
2. **Primary Action:** The single thing a visitor should understand or do first.
3. **Named Aesthetic:** One specific visual direction from the playbook below (never "clean/modern").
4. **Color Mood:** Tinted neutral family (warm paper, cool slate, deep charcoal, olive stone) + one confident accent color.
5. **Typography Pairing:** One distinctive display face + one readable body face (plus monospace if technical).
6. **Signature Detail:** One memorable interaction, layout move, or visual craft element.

---

## Step 2: Named Aesthetic Playbook

Pick **one** named direction that fits the subject matter and hold it consistently across every section.

| Named Aesthetic | Color Mood & Neutrals | Typography Pairing | Layout Rhythm & Signature Moves | Best Fit |
|---|---|---|---|---|
| **Editorial Magazine** | Warm cream paper (`oklch(0.97 0.01 85)`), deep ink (`oklch(0.18 0.02 60)`), burnt vermilion or forest accent | High-contrast serif display (Fraunces, Instrument Serif, Zodiak) + humanist sans body (Plus Jakarta Sans, Switzer) | Asymmetric 12-col grid, hairline `1px` rules, pull-quotes, oversized section numerals, generous reading measure (`62–68ch`) | Portfolios, essays, publications, studios |
| **Swiss / Industrial Minimal** | Crisp off-white (`oklch(0.98 0.004 240)`), carbon black, signal orange or cobalt accent | Tight geometric or neo-grotesk display (Space Grotesk, Cabinet Grotesk, Syne) + clean sans/mono | Visible structural borders (`1px solid`), tabular numerals (`tabular-nums`), sharp `0–4px` radii, strict alignment | Engineering portfolios, hardware, architecture, tools |
| **Warm Organic** | Sand/linen surface, espresso ink, terracotta, sage, or ochre accent | Friendly humanist serif or rounded display (Lora, Recoleta-style, Outfit) + warm sans | Soft `16–24px` radii, full-bleed photography with natural grain, relaxed vertical pacing, tactile cards without heavy drop shadows | Hospitality, wellness, food, indie makers |
| **Dark Technical / Instrument** | Deep obsidian (`oklch(0.14 0.015 255)`), subtle `#ffffff/8%` hairlines, crisp cyan, lime, or amber accent | Condensed or geometric sans display + precision mono (`JetBrains Mono`, `IBM Plex Mono`) | Instrument-panel density, subtle 1px borders instead of blurred glow cards, live metrics, crisp keyboard focus rings | Developer tools, telemetry, robotics, CAD/SaaS |
| **Brutalist / Zine** | Stark newsprint or high-contrast acid/ink pairing, zero gradients | Oversized uppercase grotesque or mono display + stark body | Thick `2px` black borders, offset solid shadows (`4px 4px 0`), zero border-radius, raw collage or sticker badges | Creative coding, art events, indie launches |
| **Soft Tactile / Glass** | Translucent mist surfaces over subtle tinted canvas, deep slate text, jewel-tone accent | Refined sans display (Satoshi, General Sans) + balanced sans body | Layered surfaces (`backdrop-blur` used on at most 1–2 floating bars/overlays, never every card), inner 1px specular top edge | Consumer productivity, audio/media apps |
| **Retro-Futurist** | CRT charcoal or warm parchment + phosphor amber, teal, or copper accent | Technical display + crisp monospace labels (`Space Mono`, `IBM Plex Mono`) | Grid overlays, chamfered or bracketed corners, subtle scanline/dot-matrix texture on a single hero canvas | Audio gear, space/aero, synth tools, games |

---

## Step 3: Design Tokens Before Components

Define tokens first in CSS variables and Tailwind v4 `@theme` (`src/index.css`) so every component, chart, and illustration inherits one coherent system instead of ad-hoc utility hex values.

Why **OKLCH** + **tinted neutrals**: Pure `#000000`, `#ffffff`, and neutral Tailwind `slate`/`gray` look sterile and unbranded. Mixing 1–3% of your primary hue into neutrals unifies the page, and `oklch(L C H)` keeps perceived brightness consistent across shades.

```css
@import "tailwindcss";

@theme {
  /* Tinted neutral scale (example: warm architectural paper + carbon + terracotta) */
  --color-bg: oklch(0.975 0.008 80);
  --color-surface: oklch(0.992 0.004 80);
  --color-surface-muted: oklch(0.945 0.012 80);
  --color-ink: oklch(0.185 0.015 65);
  --color-ink-muted: oklch(0.46 0.018 70);
  --color-border: oklch(0.87 0.014 75);

  /* Single confident accent */
  --color-accent: oklch(0.56 0.18 32);
  --color-accent-ink: oklch(0.98 0.005 80);

  /* Typography roles */
  --font-display: "Instrument Serif", Georgia, serif;
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;

  /* Intentional radius & motion tokens */
  --radius-card: 0.375rem;
  --radius-pill: 9999px;
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --duration-fast: 160ms;
  --duration-base: 320ms;
}
```

---

## Anti-Slop Rules

Avoid default AI patterns unless the user's explicit brand brief demands them. Each rule below includes **why** it matters so you can apply the underlying principle to edge cases.

| Avoid (AI Slop) | Why It Fails | Do This Instead |
|---|---|---|
| **Purple-to-blue gradients on white or near-black** | Signals uncustomized template output within half a second. | Use tinted neutrals paired with **one** deliberate accent color (`--color-accent`) and flat or subtly textured surfaces. |
| **Inter, Roboto, or `system-ui` as the sole typeface** | Removes typographic voice and collapses visual hierarchy. | Pair one expressive display face (`--font-display`) with a distinct, readable body face (`--font-sans`); tighten headline tracking (`-0.02em` to `-0.04em`). |
| **Repeated 3-column icon + title + 2-line feature cards** | Creates monotonous visual rhythm and hides real hierarchy. | Vary section rhythm: alternate full-bleed bands, asymmetric 2-column splits, numbered tables, interactive demos, and quiet editorial prose. |
| **Stock unmodified shadcn/ui** (default radius, gray palette, drop shadows) | Every app looks identical regardless of domain. | Override `--radius`, `--background`, `--foreground`, `--primary`, `--border`, and font variables in CSS before adding components. |
| **Glassmorphism, neon glow, or heavy blur on every surface** | Degrades contrast, hurts scroll performance, and flattens focal hierarchy. | Use crisp `1px` tinted borders (`--color-border`) for structure; reserve blur/elevation for overlays, sticky navs, or dialogs. |
| **Generic stock-photo heroes & fake "Trusted by" logo strips** | Erodes credibility immediately when logos or photos don't match the real subject. | Use real project photography, custom SVG diagrams/charts, or domain-authentic UI previews; omit social proof unless real data exists. |
| **Emoji as UI icons, lorem ipsum, or "Unlock the power of..." copy** | Reads as placeholder slop and breaks visual alignment across OSes. | Pick one vector icon set (Lucide, Phosphor, Heroicons, or Tabler) and write specific, concrete copy grounded in the user's subject. |
| **Centered-everything symmetry** | Produces static, flyer-like pages with weak scanning paths. | Anchor left-aligned editorial blocks, asymmetric splits (`7/5` or `4/8`), clear scale contrast (e.g., `clamp(2.5rem, 6vw, 5.25rem)` hero vs `1rem` body), and purposeful negative space. |
