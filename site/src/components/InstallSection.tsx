import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";

type InstallMethod = {
  id: "cli" | "claude" | "cursor" | "codex";
  label: string;
  command: string;
  note: string;
};

const INSTALL_METHODS: InstallMethod[] = [
  {
    id: "cli",
    label: "Universal CLI",
    command: "npx skills add SkinnDeep/unslop",
    note: "Installs into your detected agent directories using the open Agent Skills CLI.",
  },
  {
    id: "claude",
    label: "Claude Code",
    command:
      "git clone https://github.com/SkinnDeep/unslop.git ~/.claude/skills/unslop",
    note: "Clone into ~/.claude/skills/unslop globally or .claude/skills/unslop per project.",
  },
  {
    id: "cursor",
    label: "Cursor",
    command:
      "git clone https://github.com/SkinnDeep/unslop.git ~/.cursor/skills/unslop",
    note: "Cursor also reads the cross-agent .agents/skills/unslop directory automatically.",
  },
  {
    id: "codex",
    label: "Codex & Copilot",
    command:
      "git clone https://github.com/SkinnDeep/unslop.git ~/.agents/skills/unslop",
    note: "Shared cross-agent standard recognized by Codex CLI, GitHub Copilot, and Gemini CLI.",
  },
];

export function InstallSection() {
  const [activeId, setActiveId] = useState<InstallMethod["id"]>("cli");
  const [copied, setCopied] = useState(false);

  const activeMethod =
    INSTALL_METHODS.find((item) => item.id === activeId) ?? INSTALL_METHODS[0];

  async function handleCopyCommand() {
    try {
      await navigator.clipboard.writeText(activeMethod.command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <>
      <section
        id="install"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-16 sm:py-24"
      >
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2rem,3.6vw,2.9rem)] font-normal leading-[1.06] tracking-[-0.03em]">
              Add unslop in thirty seconds.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              Pairs natively with{" "}
              <a
                href="https://github.com/pbakaus/impeccable"
                target="_blank"
                rel="noreferrer"
                className="text-[var(--color-ink)] underline decoration-[var(--color-border-strong)] underline-offset-4 transition-colors duration-200 hover-accent"
              >
                Impeccable
              </a>{" "}
              (<code className="text-[13px]">npx impeccable install</code>): when installed,
              unslop defers to Impeccable’s context and critique passes automatically.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div
              role="tablist"
              aria-label="Agent installation target"
              className="flex flex-wrap gap-6 border-b border-[var(--color-border)]"
            >
              {INSTALL_METHODS.map((method) => {
                const isSelected = method.id === activeId;
                return (
                  <button
                    key={method.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveId(method.id);
                      setCopied(false);
                    }}
                    className={`relative min-h-[44px] cursor-pointer pb-2.5 text-[14px] transition-colors duration-200 ${
                      isSelected
                        ? "text-[var(--color-ink)]"
                        : "text-[var(--color-ink-muted)] hover-ink"
                    }`}
                  >
                    {method.label}
                    {isSelected && (
                      <motion.span
                        layoutId="install-underline"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] bg-[var(--color-accent)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border border-[var(--color-border-strong)] bg-[var(--color-bg)] px-5 py-4 sm:flex-row sm:items-center">
              <code className="overflow-x-auto text-[14px] text-[var(--color-ink)]">
                {activeMethod.command}
              </code>

              <button
                type="button"
                onClick={handleCopyCommand}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-[13px] text-[var(--color-ink)] transition-[border-color,transform] duration-200 hover:border-[var(--color-ink)] active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <p className="mt-3 text-[13px] text-[var(--color-ink-muted)]">{activeMethod.note}</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg)] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 text-[13px] text-[var(--color-ink-muted)] sm:px-10">
          <span className="font-medium text-[var(--color-ink)]">unslop · Apache-2.0</span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/SkinnDeep/unslop/blob/main/SKILL.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-200 hover-ink"
            >
              <span>SKILL.md</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/SkinnDeep/unslop/blob/main/NOTICE.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-200 hover-ink"
            >
              <span>Attribution</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/SkinnDeep/unslop"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors duration-200 hover-ink"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
