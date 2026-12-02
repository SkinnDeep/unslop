# Component Sources & Registries

> Last verified: 2026-12-01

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

## Practical Notes & Gotchas

### shadcn/ui CLI v4: Base UI vs. Radix UI
- `npx shadcn@latest init` now defaults to **Base UI** (`@base-ui/react`) instead of Radix UI (`--base base`).
- Pass `--base radix` if you are integrating third-party registry components that still expect Radix's `asChild` prop (`Slot`). Base UI components use explicit `render` props instead of `asChild`.
- You can pass a custom theme preset directly during init: `npx shadcn@latest init --preset <preset-code>`.

### Registry Selection Decision Guide
- **Building a SaaS dashboard, settings screen, or data-dense tool?** Start with **shadcn/ui** + **coss ui** (or **Kibo UI** for specialized pickers/dropzones).
- **Building a product launch page or portfolio?** Start with **shadcn/ui** + **Motion Primitives** (subtle craft) and add **1–2** focal effects from **Magic UI**, **React Bits**, or **Aceternity UI**.
- **Cannot find a layout/widget pattern?** Search **21st.dev** (`npx @21st-dev/cli add <user>/<slug>` or copy its registry URL into `npx shadcn@latest add`).
- **Rule of restraint:** Never mix Aceternity spotlight effects, Magic UI border beams, and React Bits shader cursors on the same screen. One focal effect creates hierarchy; five effects create noise.
