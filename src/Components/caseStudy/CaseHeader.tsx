import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Reveal from "../Reveal";
import { ArrowLeft } from "../icons";
import { useLanguage } from "../../i18n/context";

export type Stat = { value: string; label: string };
export type MetaRow = { label: string; value: ReactNode };

type CaseHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Anchor on Home the back link returns to. */
  backTo: string;
  badge?: string;
  actions: ReactNode;
  stats: Stat[];
  meta: MetaRow[];
};

/** Top of a case study: back link, title, calls to action, headline numbers and role/tools. */
function CaseHeader({ eyebrow, title, subtitle, backTo, badge, actions, stats, meta }: CaseHeaderProps) {
  const { t } = useLanguage();

  return (
    <header className="relative overflow-hidden px-4 pb-14 pt-32 sm:px-6 sm:pb-20 sm:pt-40 lg:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-dot-grid mask-fade-edges opacity-60" />
        <div className="absolute left-1/2 top-[-20%] h-[480px] w-[480px] -translate-x-1/2 animate-aurora rounded-full bg-brand/20 blur-[130px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <Link
            to={backTo}
            className="mb-10 inline-flex items-center gap-2 text-sm text-mist transition-colors duration-500 hover:text-chalk"
          >
            <ArrowLeft />
            {t.common.back}
          </Link>

          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">{eyebrow}</p>
            {badge && <StatusBadge label={badge} />}
          </div>
          <h1 className="max-w-4xl font-display text-3xl font-bold leading-[1.1] tracking-tight text-chalk sm:text-5xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{subtitle}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">{actions}</div>
        </Reveal>

        <Reveal delay={120}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-edge bg-edge lg:grid-cols-4">
            {stats.map((stat) => (
              // Label first in the markup (dt before dd), value first on screen.
              <div key={stat.label} className="flex flex-col-reverse justify-end bg-ink-700 px-5 py-6 sm:px-7">
                <dt className="mt-1 text-xs leading-snug text-mist sm:text-sm">{stat.label}</dt>
                <dd className="font-display text-3xl font-bold tracking-tight text-chalk sm:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-8 space-y-4 text-sm">
            {meta.map((row) => (
              <div key={row.label} className="sm:grid sm:grid-cols-[140px_1fr] sm:gap-6">
                <dt className="font-semibold text-chalk">{row.label}</dt>
                <dd className="mt-1.5 text-mist sm:mt-0">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </header>
  );
}

/** Pulsing "in progress" pill. */
export function StatusBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-200">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-300 opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-300" />
      </span>
      {label}
    </span>
  );
}

/** Tool chips used in headers and feature cards. */
export function ToolChips({ tools }: { tools: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tools.map((tool) => (
        <li key={tool} className="rounded-full border border-edge bg-ink-500/60 px-2.5 py-1 text-[11px] font-medium text-mist">
          {tool}
        </li>
      ))}
    </ul>
  );
}

export default CaseHeader;
