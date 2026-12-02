# Animation, Motion & Interaction Micro-Craft

> Last verified: 2026-12-02

Great motion explains spatial relationships, confirms touch, and stays invisible once learned. Bad motion delays content, janks scroll, or bounces ten elements at once.

---

## Core Motion & Design-Engineering Micro-Craft

Synthesized from modern design-engineering standards (including **Emil Kowalski**'s animation principles and **Rauno Freiberg**'s interaction guidelines):

1. **The 300ms UI Cap:** Keep interactive UI transitions (tabs, popovers, drawers, hover responses) under `300ms` (`140ms–220ms` ideal). Slow UI animations make the interface feel sluggish.
2. **Use `ease-out` for entrances, never `ease-in`:** Elements entering or exiting should start fast (immediate response) and settle smoothly (`cubic-bezier(0.16, 1, 0.3, 1)`). `ease-in` feels laggy at the start.
3. **Never animate from `scale(0)`:** Real objects don't collapse to nothingness. Animate dialogs, tooltips, and menus from `scale(0.94–0.98)` + `opacity: 0`.
4. **Tactile press & frequency discipline:** Add subtle `active:scale-[0.98]` feedback on primary tactile buttons; strip entrance animations from high-frequency repeated actions (keyboard shortcuts, rapid tab toggles).
5. **Pointer-event & layout stability:** Put `pointer-events-none` on all decorative scrims, glows, and animated `layoutId` pills so clicks never get swallowed. Never change `font-weight` on hover or active states (changing weight shifts text width and jitters neighbors).
6. **Isolate hover states to pointer devices:** Wrap hover-only transforms inside `@media (hover: hover)` so touch screens don't get stuck in sticky hover states.
7. **Animate compositor properties only (`transform`, `opacity`, `clip-path`) & respect `prefers-reduced-motion`:** Wrap React apps in `<MotionConfig reducedMotion="user">` and guard CSS scroll animations with `@media (prefers-reduced-motion: no-preference)`.

---

## Verified Libraries & APIs

| Tool | URL & Repo | License & Status | When to Choose | Install / Usage Hint |
|---|---|---|---|---|
| **Native CSS** (`@starting-style`, `scroll()`, `view()`, View Transitions) | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations) | Open Web Standard | **First choice** for hover/focus states, `<dialog>`/`[popover]` entry animations, and simple scroll progress/reveals. | Zero install; guard scroll timelines with `@supports (animation-timeline: view())` |
| **Motion** *(formerly Framer Motion)* | [motion.dev](https://motion.dev) · [motiondivision/motion](https://github.com/motiondivision/motion) | MIT core *(optional paid Motion+)* · ~36k stars · Active | **Default for React** (springs, `layoutId`, `whileInView`, gestures, `useScroll`) and lightweight vanilla JS (`animate`, `inView`, `scroll`). | `npm install motion` -> `import { motion, MotionConfig } from "motion/react"` |
| **GSAP** | [gsap.com](https://gsap.com) · [greensock/GSAP](https://github.com/greensock/GSAP) | **Standard License — 100% free** for personal & commercial sites *(incl. `ScrollTrigger`, `SplitText`, `MorphSVG`, `DrawSVG`, `ScrollSmoother`)*; only prohibited for competing visual animation builders · Active | Complex multi-step timelines, pinned scroll storytelling, SVG morph/draw paths, and kinetic typography. | `npm install gsap @gsap/react` |
| **Lenis** | [lenis.dev](https://lenis.dev) · [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | MIT · ~17.5k stars · Active | Editorial or portfolio sites that benefit from subtle momentum scrolling. **Use lightly**; skip on dense dashboards/forms. | `npm install lenis` |
| **dotLottie** | [lottiefiles.com](https://lottiefiles.com) · [LottieFiles/dotlottie-web](https://github.com/LottieFiles/dotlottie-web) | MIT · ~960 stars · Active | Playing designer-exported `.lottie` or Lottie JSON vector illustrations with minimal bundle impact. | `npm install @lottiefiles/dotlottie-react` |
| **Rive** | [rive.app](https://rive.app) · [rive-app/rive-react](https://github.com/rive-app/rive-react) | MIT runtime (free editor tier) · ~1.2k stars · Active | Interactive state-machine vector graphics that react to pointer tracking, toggles, or loading states. | `npm install @rive-app/react-canvas` |
| **Three.js / React Three Fiber** | [threejs.org](https://threejs.org) · [mrdoob/three.js](https://github.com/mrdoob/three.js) · [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | MIT · ~120k / ~34k stars · Active | **Only when 3D is the point of the site** (product configurators, spatial/engineering showcases). Lazy-load and supply a static fallback. | `npm install three @react-three/fiber @react-three/drei` |

> **Package warning:** Always install `motion` (`motion/react`), never the deprecated `framer-motion` package name, in new projects.

---

## Copy-Ready Patterns

### 1. Native CSS Scroll Reveal & `@starting-style` (Zero JS)
- **Browser support (verified 2026-12-01):**
  - `@starting-style` + `transition-behavior: allow-discrete`: **Baseline 2024** (Chrome 117+, Safari 17.5+, Firefox 129+).
  - `animation-timeline: view()` / `scroll()`: **Baseline 2026** (Chrome 115+, Safari 26+, Firefox 159+). Wrap in `@supports` + `prefers-reduced-motion: no-preference`.
  - View Transitions API: Same-document SPA transitions are Baseline (Chrome 111+, Safari 18+, Firefox 144+); cross-document MPA transitions work in Chrome 126+ and Safari 18.2+ as progressive enhancement.

```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal-on-scroll {
      animation: fade-rise linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 28%;
    }
  }
}

@keyframes fade-rise {
  from { opacity: 0; transform: translateY(14px); }
  to { opacity: 1; transform: translateY(0); }
}
```

### 2. Motion (`motion/react`) with Reduced-Motion Guard & Safe `layoutId`
```tsx
import { MotionConfig, motion } from "motion/react";

export function AppShell({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function TabUnderline({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <motion.span
      layoutId="tab-underline"
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-px bg-[var(--color-ink)]"
    />
  );
}
```

### 3. GSAP + ScrollTrigger with `matchMedia`
```tsx
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function PinnedStory() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".story-step", {
        opacity: 0,
        y: 18,
        duration: 0.45,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: scope.current, start: "top 78%" },
      });
    });
  }, { scope });

  return <div ref={scope}>...</div>;
}
```
