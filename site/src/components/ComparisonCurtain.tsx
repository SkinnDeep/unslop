import { useState } from "react";
import { motion } from "motion/react";
import { MoveHorizontal } from "lucide-react";
import beforeShot from "../assets/before.png";
import afterShot from "../assets/after.png";

type ViewPreset = {
  id: "before" | "split" | "after";
  label: string;
  splitPercent: number;
};

const PRESETS: ViewPreset[] = [
  { id: "before", label: "Before (0%)", splitPercent: 100 },
  { id: "split", label: "Split (50 / 50)", splitPercent: 50 },
  { id: "after", label: "After unslop (100%)", splitPercent: 0 },
];

export function ComparisonCurtain() {
  const [splitPercent, setSplitPercent] = useState(50);

  const activePresetId =
    splitPercent >= 95 ? "before" : splitPercent <= 5 ? "after" : "split";

  return (
    <section
      id="comparison"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--color-border)] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2rem,3.8vw,3.1rem)] font-normal leading-[1.04] tracking-[-0.03em]">
              Same brief, one skill apart.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              Both screenshots were captured at 1280×800 for a pocket alpine barometer landing page
              (Cairn Instruments Baro-02). Drag the curtain or switch presets to inspect the shift.
            </p>
          </div>

          <div
            role="group"
            aria-label="Comparison view presets"
            className="flex flex-wrap items-center gap-6"
          >
            {PRESETS.map((preset) => {
              const isSelected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setSplitPercent(preset.splitPercent)}
                  className={`relative min-h-[40px] cursor-pointer pb-1.5 text-[13px] tabular-nums transition-colors duration-200 ${
                    isSelected
                      ? "text-[var(--color-ink)]"
                      : "text-[var(--color-ink-muted)] hover-ink"
                  }`}
                >
                  {preset.label}
                  {isSelected && (
                    <motion.span
                      layoutId="comparison-underline"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] bg-[var(--color-accent)]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Unboxed Comparison Specimen Frame */}
        <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden border border-[var(--color-border-strong)] bg-[var(--color-surface-subtle)] select-none">
          {/* Underlying AFTER screenshot */}
          <img
            src={afterShot}
            alt="Redesigned Cairn Instruments Baro-02 site built with unslop featuring full-bleed dark basalt hardware photography and Albert Sans typography"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
          />

          {/* Clipped BEFORE screenshot */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          >
            <img
              src={beforeShot}
              alt="Default unguided AI output featuring dark slate background, purple-to-blue gradient text, Inter font, and three emoji cards"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </div>

          {/* Tactile Divider Line & Handle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 z-10 w-px bg-[var(--color-surface)] shadow-[0_0_0_1px_oklch(0.165_0.01_55/0.35)]"
            style={{ left: `${splitPercent}%` }}
          >
            <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm">
              <MoveHorizontal className="h-4 w-4" />
            </div>
          </div>

          {/* Full-area accessible range slider */}
          <input
            type="range"
            min={0}
            max={100}
            value={splitPercent}
            aria-label="Drag to compare before and after screenshots"
            onChange={(event) => setSplitPercent(Number(event.target.value))}
            className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>

        {/* Concise Unboxed Diagnosis Columns */}
        <div className="mt-8 grid gap-8 border-t border-[var(--color-border)] pt-6 md:grid-cols-2">
          <div>
            <h3 className="text-[14px] font-medium text-[var(--color-ink)]">
              Without skill — statistical template defaults
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
              Generic dark slate, glowing purple radial blob, Inter, floating sparkle pill, fake
              logo strip, buzzword headline, and three identical emoji cards.
            </p>
          </div>
          <div>
            <h3 className="text-[14px] font-medium text-[var(--color-ink)]">
              With unslop — physical scene &amp; editorial restraint
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--color-ink-muted)]">
              Grounded in wet alpine basalt, full-bleed studio hardware photography, sculptural
              400-weight Albert Sans, zero hero cards or mono kickers, and unboxed Recharts
              telemetry.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
