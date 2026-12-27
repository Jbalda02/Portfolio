import CaseHeader, { ToolChips } from "../Components/caseStudy/CaseHeader";
import CaseSection from "../Components/caseStudy/CaseSection";
import CaseFooter from "../Components/caseStudy/CaseFooter";
import PipelineDiagram from "../Components/PipelineDiagram";
import { Check, GitHubMark } from "../Components/icons";
import { buttonSecondary } from "../Components/ui";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";
import { formatNumber } from "../utils/format";
import { DASHBOARD_REPO_URL, STACK, kpis, phases, type PhaseStatus } from "../data/dashboard";

const card = "rounded-2xl border border-edge bg-ink-600/60";
const lead = "max-w-3xl text-base leading-relaxed text-mist sm:text-lg";

const STATUS_STYLE: Record<PhaseStatus, { dot: string; pill: string }> = {
  done: { dot: "bg-brand text-white", pill: "border-brand/40 bg-brand/10 text-brand-soft" },
  next: { dot: "border border-amber-300 bg-ink-800 text-amber-200", pill: "border-amber-400/30 bg-amber-400/10 text-amber-200" },
  planned: { dot: "border border-dashed border-dusk bg-ink-800 text-dusk", pill: "border-edge-bright text-dusk" },
};

function Dashboard() {
  const { lang, t } = useLanguage();
  const copy = t.dashboardStudy;
  useDocumentTitle(copy.docTitle);

  return (
    <main className="relative">
      <CaseHeader
        backTo="/#projects"
        eyebrow={copy.eyebrow}
        badge={t.common.inProgress}
        title={copy.title}
        subtitle={copy.subtitle}
        actions={
          <a href={DASHBOARD_REPO_URL} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
            <GitHubMark />
            {t.common.viewCode}
          </a>
        }
        stats={[
          { value: formatNumber(kpis.banks, lang), label: copy.kpiBanks },
          { value: formatNumber(kpis.files, lang), label: copy.kpiFiles },
          { value: formatNumber(kpis.balances, lang), label: copy.kpiBalances },
          { value: formatNumber(kpis.recalculated, lang), label: copy.kpiRecalculated },
        ]}
        meta={[
          { label: t.common.roleLabel, value: copy.roleValue },
          { label: t.common.statusLabel, value: copy.statusValue },
          { label: t.common.toolsLabel, value: <ToolChips tools={STACK} /> },
        ]}
      />

      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <CaseSection index={1} title={copy.goal.title}>
            <div className={`space-y-5 ${lead}`}>
              {copy.goal.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </CaseSection>

          <CaseSection index={2} title={copy.sources.title}>
            <ul className="grid max-w-4xl gap-4 sm:grid-cols-2">
              {copy.sources.items.map((item) => {
                // "Name: description" → bold name, plain description.
                const [name, ...rest] = item.split(": ");
                return (
                  <li key={item} className={`${card} p-5 text-sm leading-relaxed text-mist`}>
                    <span className="block font-semibold text-chalk">{name}</span>
                    <span className="mt-1.5 block">{rest.join(": ")}</span>
                  </li>
                );
              })}
            </ul>
            <p className={`mt-8 ${lead}`}>{copy.sources.ingest}</p>
          </CaseSection>

          <CaseSection index={3} title={copy.architecture.title}>
            <p className={lead}>{copy.architecture.lead}</p>
            <div className={`mt-8 p-4 sm:p-6 ${card}`}>
              <PipelineDiagram wide />
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {copy.architecture.decisions.map((decision) => (
                <li key={decision} className="flex gap-3 text-sm leading-relaxed text-mist sm:text-base">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {decision}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection index={4} title={copy.quality.title}>
            <p className={lead}>{copy.quality.lead}</p>
            <ol className="mt-8 space-y-4">
              {copy.quality.findings.map((finding, i) => (
                <li key={finding} className={`${card} flex gap-4 p-5 text-sm leading-relaxed text-mist sm:text-base`}>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-brand/10 font-display text-xs font-semibold text-brand-soft">
                    {i + 1}
                  </span>
                  <span>{finding}</span>
                </li>
              ))}
            </ol>
          </CaseSection>

          <CaseSection index={5} title={copy.roadmap.title}>
            <ol className="relative max-w-3xl space-y-7 border-l border-edge-bright pl-8">
              {phases.map((phase, i) => {
                const style = STATUS_STYLE[phase.status];
                const text = copy.roadmap.phases[phase.key];
                return (
                  <li key={phase.key} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[45px] top-0 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold ring-4 ring-ink-800 ${style.dot}`}
                    >
                      {phase.status === "done" ? <Check className="h-3.5 w-3.5" /> : i}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <h3
                        className={`font-display text-lg font-semibold ${phase.status === "planned" ? "text-mist" : "text-chalk"}`}
                      >
                        {text.title}
                      </h3>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${style.pill}`}
                      >
                        {copy.roadmap.status[phase.status]}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-mist sm:text-base">{text.text}</p>
                  </li>
                );
              })}
            </ol>
          </CaseSection>

          <CaseSection index={6} title={copy.limits.title}>
            <ul className="max-w-3xl space-y-4">
              {copy.limits.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-mist sm:text-base">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dusk" />
                  {bullet}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseFooter nextTo="/tesis" nextTitle={t.thesisFeature.title} />
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
