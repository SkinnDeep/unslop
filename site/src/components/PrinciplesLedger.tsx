const PRINCIPLES = [
  {
    title: "Ban Gen-1 and Gen-2 AI tells",
    summary:
      "Rejects purple-to-blue gradients and Inter defaults alongside 2025/2026 escape hatches—reflexive beige-and-orange, Space Grotesk, floating eyebrow pills, 01 // mono kickers, CSS dot grids, and nested card stacks.",
  },
  {
    title: "Ground a physical scene & hero archetype",
    summary:
      "Requires stating a real lighting condition and material surface first, then choosing one of five studio hero compositions (Full-Bleed Photography, Monumental Type, Drenched Monograph, Split Atelier, or Flat Instrument Workspace).",
  },
  {
    title: "Follow the 4-step visual media ladder",
    summary:
      "Uses user assets, image generation, or live-verified photography—explicitly banning hallucinated Unsplash URLs from memory and cartoon <svg> hardware illustrations, pivoting cleanly to typography-first monographs when no photos exist.",
  },
  {
    title: "Free tools, micro-craft, & visual rejection gate",
    summary:
      "Routes agents to verified MIT/Apache libraries (Motion, GSAP, Recharts, shadcn/ui, Fontsource), enforces sub-300ms ease-out micro-craft, and rejects rendered builds until the 1280×800 screenshot passes inspection.",
  },
];

export function PrinciplesLedger() {
  return (
    <section
      id="principles"
      className="border-t border-[var(--color-border)] bg-[var(--color-bg)] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[clamp(2rem,3.6vw,2.9rem)] font-normal leading-[1.06] tracking-[-0.03em]">
            What unslop enforces before a single component ships.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
            Progressive-disclosure references keep the core workflow at 101 lines and load deep
            guides only when needed for components, animation, charts, assets, or GitHub Pages.
          </p>
        </div>

        <div className="border-t border-[var(--color-border-strong)] lg:col-span-8">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="grid gap-3 border-b border-[var(--color-border)] py-6 sm:grid-cols-12 sm:items-baseline"
            >
              <h3 className="text-[15px] font-medium text-[var(--color-ink)] sm:col-span-5">
                {item.title}
              </h3>
              <p className="text-[14px] leading-relaxed text-[var(--color-ink-muted)] sm:col-span-7">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
