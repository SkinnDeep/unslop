import { useState } from "react";
import { ArrowDown, Check, Copy } from "lucide-react";

const INSTALL_CMD = "npx skills add SkinnDeep/unslop";

export function Hero() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(INSTALL_CMD);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <section
      id="top"
      className="mx-auto flex min-h-[calc(82svh-4.5rem)] max-w-[1200px] flex-col justify-between px-6 pt-14 pb-10 sm:px-10 sm:pt-20"
    >
      <div className="my-auto max-w-4xl py-6">
        <h1 className="font-display text-[clamp(2.85rem,6.4vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.032em] text-[var(--color-ink)]">
          Stop shipping websites everyone clocks as AI.
        </h1>

        <p className="mt-7 max-w-[54ch] text-[16px] leading-relaxed text-[var(--color-ink-muted)] sm:text-[18px]">
          <strong className="font-medium text-[var(--color-ink)]">unslop</strong> is an open agent
          skill that replaces Gen-1 purple gradients and Gen-2 beige-and-badge clichés with
          physical-scene direction, studio hero composition, and verified free frontend libraries.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-full bg-[var(--color-ink)] px-6 py-3 text-[14px] font-medium text-[var(--color-bg)] transition-[background-color,transform] duration-200 hover:bg-[var(--color-accent)] active:scale-[0.98]"
          >
            <span className="tabular-nums">{INSTALL_CMD}</span>
            {copied ? (
              <span className="inline-flex items-center gap-1 text-[13px]">
                <Check className="h-4 w-4" aria-hidden="true" />
                Copied
              </span>
            ) : (
              <Copy className="h-4 w-4 opacity-80" aria-hidden="true" />
            )}
          </button>

          <a
            href="#comparison"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] text-[var(--color-ink-muted)] underline decoration-[var(--color-border-strong)] underline-offset-4 transition-colors duration-200 hover-ink"
          >
            <span>Inspect real before &amp; after</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5 text-[13px] text-[var(--color-ink-muted)]">
        <span>Works with Claude Code, Cursor, Codex CLI, Copilot &amp; Gemini CLI</span>
        <span className="tabular-nums">Apache-2.0 · Release v1.0.0</span>
      </div>
    </section>
  );
}
