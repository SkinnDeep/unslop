# Component Sources & Registries

> Last verified: 2026-12-02

**Golden rule:** Search these registries before hand-building complex UI patterns (data tables, command palettes, dialogs, multi-step forms, carousels, navbars, or hero effects). Hand-rolled accessibility logic (focus trapping, ARIA roles, keyboard navigation) almost always has subtle bugs.

**Customization rule:** Never ship a registry component with stock defaults. Wire it to your project's CSS design tokens (`--color-*`, `--radius-*`, `--font-*`) immediately after adding it.

---

## Core Registries

| Resource | URL & Repo | License & Status | When to Choose | One-Line Install / Usage |
|---|---|---|---|---|
| **shadcn/ui** | [ui.shadcn.com](https://ui.shadcn.com) · [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | MIT · ~130k stars · Active | **Default base** for React + Tailwind UI primitives (buttons, forms, dialogs, tables, sheets, charts). | `npx shadcn@latest init` then `npx shadcn@latest add button dialog` |
| **Magic UI** | [magicui.design](https://magicui.design) · [magicuidesign/magicui](https://github.com/magicuidesign/magicui) | MIT · ~24k stars · Active | Animated marketing primitives: bento grids, marquees, animated beams, number tickers, border beams. | `npx shadcn@latest add @magicui/bento-grid` |
| **Aceternity UI** | [ui.aceternity.com](https://ui.aceternity.com) | Free core components (Pro tier optional/paid) · Active | High-impact spotlight, parallax, 3D card/hero effects. Use **sparingly** (at most 1–2 focal moments per site). | `npx shadcn@latest add @aceternity/spotlight` |
| **React Bits** | [reactbits.dev](https://reactbits.dev) · [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits) | MIT · ~52.8k stars · Active | Animated text reveals, shader/canvas backgrounds, creative cursors, interactive cards. | `npx shadcn@latest add @react-bits/SplitText-TS-TW` |
| **21st.dev** | [21st.dev](https://21st.dev) · [serafimcloud/21st](https://github.com/serafimcloud/21st) | MIT/ISC tooling; per-component creator licenses · Active | Searchable community marketplace of 10k+ shadcn-compatible components when core registries lack a specific pattern. | `npx shadcn@latest add <component-registry-url>` |

---

## Verified Companion & Specialist Registries

Evaluated for maintenance, license clarity, and craft quality:

| Resource | URL & Repo | License & Status | When to Choose | One-Line Install / Usage |
|---|---|---|---|---|
| **coss ui** *(formerly Origin UI)* | [coss.com/ui](https://coss.com/ui) *(legacy Radix snapshot: [coss.com/origin](https://coss.com/origin))* · [cosscom/ui](https://github.com/cosscom/ui) | MIT for copied UI registry components (broader monorepo includes AGPL-3.0) · ~11.2k stars · Active | Dense, highly accessible **application UI** (complex inputs, filters, settings rows, tables) built on Base UI + Tailwind by the Cal.com team. | Copy/install via [coss.com/ui](https://coss.com/ui) registry CLI |
| **Motion Primitives** | [motion-primitives.com](https://motion-primitives.com) · [ibelick/motion-primitives](https://github.com/ibelick/motion-primitives) | MIT · ~7.1k stars · Active | Restrained, tasteful **micro-interactions** (morphing dialogs, sliding tabs, text effects, tooltips) built on Motion + Tailwind. | `npx shadcn@latest add @motion-primitives/text-effect` |
| **Cult UI** | [cult-ui.com](https://cult-ui.com) · [nolly-studio/cult-ui](https://github.com/nolly-studio/cult-ui) | MIT (free core) · ~5k–6.8k stars · Active | Polished composable marketing/product blocks (device frames, interactive cards, AI UI patterns). | `npx shadcn@latest add @cult-ui/<component>` |
| **Kibo UI** | [kibo-ui.com](https://kibo-ui.com) · [shadcnblocks/kibo](https://github.com/shadcnblocks/kibo) | MIT · ~4k stars · Active | Complex functional primitives: dropzones, color pickers, kanban boards, image zoom, code blocks. | `npx shadcn@latest add @kibo-ui/<component>` |
| **Animate UI** | [animate-ui.com](https://animate-ui.com) · [imskyleen/animate-ui](https://github.com/imskyleen/animate-ui) | **MIT + Commons Clause** *(free for personal/commercial apps; cannot resell/redistribute as a competing kit)* · ~4.5k stars · Active | Animated React UI primitives and animated icons when motion is central to every control. | `npx shadcn@latest add @animate-ui/<component>` |

---

## Practical Notes & Post-Install Hygiene

### 1. Configuring Namespaced Registries in `components.json`
`npx shadcn@latest init` now defaults to **Base UI** (`@base-ui/react`) instead of Radix UI (`--base base`). If a `@namespace` registry fails to resolve automatically, map its URL template inside `components.json`:

```json
{
  "registries": {
    "@magicui": "https://magicui.design/r/{name}.json",
    "@aceternity": "https://ui.aceternity.com/r/{name}.json",
    "@react-bits": "https://reactbits.dev/r/{name}.json",
    "@coss": "https://cossui.com/r/{name}.json"
  }
}
```
*(Pass `--base radix` during `init` if third-party components rely heavily on Radix's `asChild` prop, since Base UI uses `render` props instead.)*

### 2. Post-Install Hygiene Checklist (Do After Every Registry Pull)
1. **Migrate legacy `framer-motion` imports:** Some community registry files still import `"framer-motion"`. Rewrite imports to `"motion/react"` so you don't install two motion runtimes.
2. **Strip hardcoded AI utility colors:** Replace `bg-slate-900`, `from-purple-500`, `text-zinc-400`, or `border-indigo-500` inside copied components with your scene CSS tokens (`var(--color-surface)`, `var(--color-accent)`).
3. **Complete all UI states:** Ensure interactive buttons, forms, and panels style `:hover`, `:focus-visible`, `:active`, `disabled`, loading, empty, and validation/error states—not just the happy path.
4. **Enforce restraint:** Never stack Magic UI beams, Aceternity spotlights, and React Bits cursors on one screen. Keep hero bordered boxes at `0–1` max.
