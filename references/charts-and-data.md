# Charts & Data Visualization

> Last verified: 2026-12-02

Default charts scream template when they drop in rainbow bars, Arial labels, and detached legends. Treat charts as first-class typography and color design.

---

## Data-Viz Design Rules (Why + How)

1. **Bind charts to your site's design tokens.** Use your project's `--font-sans` with `font-variant-numeric: tabular-nums` and your scene-derived `--color-*` palette so charts belong on the page rather than looking like pasted screenshots.
2. **Label directly instead of relying on legends.** Legends force readers' eyes to ping-pong back and forth. Place values at bar ends, line endpoints, or inside wide slices whenever geometry allows.
3. **Never use default rainbow palettes.** Use a single accent color (`--color-accent`) for the highlighted series and muted neutral shades for context, or a perceptually balanced 2–4 step palette.
4. **Draw unboxed on the canvas.** Drop heavy outer card boxes, drop shadows, and redundant axis titles when the headline already states the unit; keep only subtle `1px` dashed horizontal gridlines.
5. **Gate scroll-triggered chart animation with `useInView`.** `<ResponsiveContainer>` runs its entrance animation immediately on mount; if a chart sits below the fold, wrap its container with `useInView(ref, { once: true, amount: 0.25 }) || reduceMotion` so the animation actually plays when scrolled into view.
6. **Make charts accessible and responsive.** Give every `<figure>` a concise `<figcaption>`, an `aria-label` summarizing the takeaway, and verify readability down to `360px` width.

---

## Verified Libraries & When to Choose Each

| Library | URL & Repo | License & Status | When to Choose | One-Line Install / Usage |
|---|---|---|---|---|
| **shadcn/ui Charts** | [ui.shadcn.com/docs/components/chart](https://ui.shadcn.com/docs/components/chart) | MIT · Active | **Default for React + shadcn projects.** Wraps Recharts with `ChartContainer`, `ChartTooltip`, and CSS variables (`--chart-1`..`--chart-5`). | `npx shadcn@latest add chart` |
| **Recharts** | [recharts.org](https://recharts.org) · [recharts/recharts](https://github.com/recharts/recharts) | MIT · ~27.8k stars · Active | Composable SVG charts in React without shadcn, or custom tooltips/labels inside React state. | `npm install recharts` |
| **Chart.js** | [chartjs.org](https://www.chartjs.org) · [chartjs/Chart.js](https://github.com/chartjs/Chart.js) | MIT · ~65k stars · Active | **Best default for static sites, Astro, or plain HTML/JS.** Fast Canvas rendering and minimal setup. | `npm install chart.js` |
| **Observable Plot** | [observablehq.com/plot](https://observablehq.com/plot) · [observablehq/plot](https://github.com/observablehq/plot) | ISC · ~5.4k stars · Active | Exploratory/statistical charts (distributions, beeswarms, small multiples) with crisp typographic defaults. | `npm install @observablehq/plot` |
| **D3.js** | [d3js.org](https://d3js.org) · [d3/d3](https://github.com/d3/d3) | ISC · ~114k stars · Active | Fully bespoke visuals: scrollytelling diagrams, geographic maps, force networks, custom SVG encodings. | `npm install d3` (or `d3-scale`, `d3-shape`) |
| **Apache ECharts** | [echarts.apache.org](https://echarts.apache.org) · [apache/echarts](https://github.com/apache/echarts) | Apache-2.0 · ~68k stars · Active | Rich operational dashboards needing heatmaps, gauges, sankeys, zoomable timelines, or Canvas performance. | `npm install echarts` |
| **uPlot** | [leeoniya/uPlot](https://github.com/leeoniya/uPlot) | MIT · ~10.7k stars · Active | High-frequency telemetry or financial time-series rendering 100k+ points at 60fps in a tiny footprint. | `npm install uplot` |
| **visx** | [airbnb.io/visx](https://airbnb.io/visx) · [airbnb/visx](https://github.com/airbnb/visx) | MIT · ~21.1k stars · Active | Custom React + D3 graphics where you want full JSX control over every `<svg>` mark and animation. | `npm install @visx/scale @visx/shape @visx/axis` |
| **Tremor** | [tremor.so](https://tremor.so) · [tremorlabs/tremor](https://github.com/tremorlabs/tremor) | Apache-2.0 · Active | Pre-styled Tailwind + Recharts analytics KPI cards, sparklines, and SaaS dashboard blocks. | Install blocks from [tremor.so](https://tremor.so) |

---

## Token-Wired Scroll-Triggered Bar Chart Pattern (Recharts v3 + Motion)

Key details shown below:
- Colors come from CSS variables (`var(--color-accent)`), never rainbow arrays.
- `(v: unknown) => ...` avoids strict TypeScript errors (`TS2322`) on Recharts v3 `<LabelList formatter>`.
- `useInView` waits to mount the chart until scrolled into view; `useReducedMotion()` renders immediately with `isAnimationActive={false}`.

```tsx
import { useRef } from "react";
import { BarChart, Bar, XAxis, ResponsiveContainer, LabelList, Cell } from "recharts";
import { motion, useInView, useReducedMotion } from "motion/react";

const data = [
  { label: "Frame v1", massKg: 14.2, highlight: false },
  { label: "Frame v2", massKg: 11.4, highlight: false },
  { label: "Topology Opt.", massKg: 7.8, highlight: true },
];

export function MassReductionChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const inView = useInView(chartRef, { once: true, amount: 0.25 });
  const reduceMotion = useReducedMotion();

  return (
    <motion.figure
      ref={chartRef}
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Chassis mass reduction from 14.2 kg to 7.8 kg across three iterations"
      className="w-full"
    >
      <figcaption className="mb-3 border-b border-[var(--color-border)] pb-2 text-xs text-[var(--color-ink-muted)]">
        Chassis mass across iterations (kg — lower is better)
      </figcaption>
      <div className="h-64 w-full">
        {(inView || reduceMotion) && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 24, right: 8, left: 8, bottom: 4 }}>
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--color-ink)", fontSize: 12, fontFamily: "var(--font-sans)" }}
              />
              <Bar dataKey="massKg" radius={[3, 3, 0, 0]} isAnimationActive={!reduceMotion}>
                {data.map((entry) => (
                  <Cell
                    key={entry.label}
                    fill={entry.highlight ? "var(--color-accent)" : "var(--color-border)"}
                  />
                ))}
                <LabelList
                  dataKey="massKg"
                  position="top"
                  formatter={(v: unknown) => `${Number(v)} kg`}
                  style={{
                    fill: "var(--color-ink)",
                    fontFamily: "var(--font-sans)",
                    fontVariantNumeric: "tabular-nums",
                    fontSize: 12,
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.figure>
  );
}
```
