# Charts & Data Visualization

> Last verified: 2026-12-01

Default charts scream template when they drop in rainbow bars, Arial labels, and detached legends. Treat charts as first-class typography and color design.

---

## Data-Viz Design Rules (Why + How)

1. **Bind charts to your site's design tokens.** Use the exact `--font-sans` / `--font-mono` (with `font-variant-numeric: tabular-nums`) and your tinted `--color-*` palette so charts feel built into the page rather than pasted screenshots.
2. **Label directly instead of relying on legends.** Legends force readers' eyes to ping-pong back and forth. Place values at bar ends, line endpoints, or inside wide slices whenever geometry allows.
3. **Never use default rainbow palettes.** Use a single accent color (`--color-accent`) for the highlighted series and muted neutral shades for context, or a perceptually balanced 2–4 step palette.
4. **Restrain gridlines and chrome.** Use subtle `1px` horizontal dashed rules (or none if values are directly labeled); drop chart boxes, heavy shadows, and redundant axis titles when the headline already states the unit.
5. **Make charts accessible and responsive.** Give every chart a concise heading/unit, an `aria-label` or `<figcaption>` summarizing the key takeaway, and ensure containers resize cleanly down to `360px` width.
6. **Respect `prefers-reduced-motion` on animated charts.** Trigger entrance transitions once on scroll when visible (`viewport={{ once: true }}`) and disable animation duration when reduced motion is requested.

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

## Token-Wired Scroll-Triggered Bar Chart Pattern (Recharts + Motion)

Key details shown below:
- Colors come from CSS variables (`var(--color-accent)`), never hardcoded rainbow arrays.
- `<LabelList>` places values directly on bars so no legend box is needed.
- `useReducedMotion()` disables bar animation when the user prefers reduced motion.

```tsx
import { BarChart, Bar, XAxis, ResponsiveContainer, LabelList, Cell } from "recharts";
import { motion, useReducedMotion } from "motion/react";

const data = [
  { label: "Frame v1", massKg: 14.2, highlight: false },
  { label: "Frame v2", massKg: 11.4, highlight: false },
  { label: "Topology Opt.", massKg: 7.8, highlight: true },
];

export function MassReductionChart() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Chassis mass reduction from 14.2 kg to 7.8 kg across three iterations"
      className="w-full"
    >
      <figcaption className="mb-3 font-mono text-xs uppercase tracking-wider text-[var(--color-ink-muted)]">
        Chassis mass across iterations (kg — lower is better)
      </figcaption>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 24, right: 8, left: 8, bottom: 4 }}>
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "var(--color-ink)", fontSize: 12, fontFamily: "var(--font-sans)" }}
            />
            <Bar dataKey="massKg" radius={[4, 4, 0, 0]} isAnimationActive={!reduceMotion}>
              {data.map((entry) => (
                <Cell
                  key={entry.label}
                  fill={entry.highlight ? "var(--color-accent)" : "var(--color-border)"}
                />
              ))}
              <LabelList
                dataKey="massKg"
                position="top"
                formatter={(v: number) => `${v} kg`}
                style={{ fill: "var(--color-ink)", fontFamily: "var(--font-mono)", fontSize: 12 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.figure>
  );
}
```
