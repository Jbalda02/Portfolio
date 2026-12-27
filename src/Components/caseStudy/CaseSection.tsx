import type { ReactNode } from "react";
import Reveal from "../Reveal";

type CaseSectionProps = { index: number; title: string; children: ReactNode };

/** A numbered case-study section: index + heading on the left rail, body on the right. */
function CaseSection({ index, title, children }: CaseSectionProps) {
  return (
    <section className="border-t border-edge py-14 sm:py-20">
      <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-12">
        <Reveal>
          <p className="font-display text-sm font-semibold tabular-nums text-brand">
            {String(index).padStart(2, "0")}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-chalk sm:text-3xl">{title}</h2>
        </Reveal>
        <Reveal delay={100} className="min-w-0">
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export default CaseSection;
