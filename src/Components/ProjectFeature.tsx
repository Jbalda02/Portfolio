import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { StatusBadge, ToolChips, type Stat } from "./caseStudy/CaseHeader";

type ProjectFeatureProps = {
  index: number;
  tag: string;
  badge?: string;
  title: string;
  summary: string;
  tools: string[];
  actions: ReactNode;
  visual: ReactNode;
  stats: Stat[];
  /** Puts the visual on the left on desktop, to alternate down the page. */
  reversed?: boolean;
};

/** A main project on Home: summary, tools and calls to action beside a visual, headline numbers below. */
function ProjectFeature({ index, tag, badge, title, summary, tools, actions, visual, stats, reversed = false }: ProjectFeatureProps) {
  return (
    <Reveal delay={80}>
      <article className="relative overflow-hidden rounded-3xl border border-edge bg-ink-600/60 backdrop-blur-sm">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-32 h-80 w-80 rounded-full bg-brand/15 blur-[110px] ${
            reversed ? "-left-32" : "-right-32"
          }`}
        />

        <div
          className={`relative grid gap-10 p-6 sm:p-10 lg:items-center lg:gap-12 ${
            reversed ? "lg:grid-cols-[1fr_1.05fr]" : "lg:grid-cols-[1.05fr_1fr]"
          }`}
        >
          <div className={reversed ? "lg:order-2" : ""}>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="font-display text-sm font-semibold tabular-nums text-brand">
                {String(index).padStart(2, "0")}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-mist">{tag}</span>
              {badge && <StatusBadge label={badge} />}
            </div>
            <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-chalk sm:text-3xl">{title}</h3>
            <p className="mt-5 text-sm leading-relaxed text-mist sm:text-base">{summary}</p>
            <div className="mt-6">
              <ToolChips tools={tools} />
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>
          </div>

          <div className={reversed ? "lg:order-1" : ""}>{visual}</div>
        </div>

        <dl className="relative grid grid-cols-2 border-t border-edge lg:grid-cols-4">
          {stats.map((stat, i) => (
            // Label first in the markup (dt before dd), value first on screen.
            <div
              key={stat.label}
              className={`flex flex-col-reverse justify-end px-6 py-6 sm:px-10 ${i % 2 === 1 ? "border-l border-edge" : ""} ${
                i >= 2 ? "border-t border-edge lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="mt-1 text-xs leading-snug text-mist sm:text-sm">{stat.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight text-chalk sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </article>
    </Reveal>
  );
}

export default ProjectFeature;
