import CaseHeader, { ToolChips } from "../Components/caseStudy/CaseHeader";
import CaseSection from "../Components/caseStudy/CaseSection";
import CaseFooter from "../Components/caseStudy/CaseFooter";
import DashboardGallery from "../Components/DashboardGallery";
import PipelineDiagram from "../Components/PipelineDiagram";
import { ArrowUpRight, GitHubMark } from "../Components/icons";
import { buttonPrimary, buttonSecondary } from "../Components/ui";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";
import { formatNumber } from "../utils/format";
import { DASHBOARD_PDF_URL, DASHBOARD_REPO_URL, STACK, kpis } from "../data/dashboard";

const card = "rounded-2xl border border-edge bg-ink-600/60";
const lead = "max-w-3xl text-base leading-relaxed text-mist sm:text-lg";

function NumberedCards({ items }: { items: string[] }) {
  return (
    <ol className="mt-8 space-y-4">
      {items.map((item, i) => (
        <li key={item} className={`${card} flex gap-4 p-5 text-sm leading-relaxed text-mist sm:text-base`}>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brand/40 bg-brand/10 font-display text-xs font-semibold text-brand-soft">
            {i + 1}
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

function Dashboard() {
  const { lang, t } = useLanguage();
  const copy = t.dashboardStudy;
  useDocumentTitle(copy.docTitle);

  return (
    <main className="relative">
      <CaseHeader
        backTo="/#projects"
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        actions={
          <>
            <a href={DASHBOARD_PDF_URL} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
              {copy.ctaPdf}
              <ArrowUpRight />
            </a>
            <a href={DASHBOARD_REPO_URL} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
              <GitHubMark />
              {t.common.viewCode}
            </a>
          </>
        }
        stats={[
          { value: formatNumber(kpis.banks, lang), label: copy.kpiBanks },
          { value: formatNumber(kpis.balances, lang), label: copy.kpiBalances },
          { value: formatNumber(kpis.recalculated, lang), label: copy.kpiRecalculated },
          { value: formatNumber(kpis.tests, lang), label: copy.kpiTests },
        ]}
        meta={[
          { label: t.common.roleLabel, value: copy.roleValue },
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

          <CaseSection index={2} title={copy.dashboard.title}>
            <p className={lead}>{copy.dashboard.lead}</p>
            <div className="mt-8">
              <DashboardGallery />
            </div>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-dusk">{copy.dashboard.design}</p>
          </CaseSection>

          <CaseSection index={3} title={copy.findings.title}>
            <p className={lead}>{copy.findings.lead}</p>
            <ol className="mt-8 divide-y divide-edge overflow-hidden rounded-2xl border border-edge bg-ink-600/60">
              {copy.findings.items.map((item) => (
                <li key={item.value} className="grid gap-2 p-5 sm:grid-cols-[200px_1fr] sm:gap-8 sm:p-6">
                  <p className="font-display text-2xl font-bold tabular-nums tracking-tight text-chalk sm:text-3xl">
                    {item.value}
                  </p>
                  <p className="text-sm leading-relaxed text-mist sm:text-base">{item.text}</p>
                </li>
              ))}
            </ol>
          </CaseSection>

          <CaseSection index={4} title={copy.sources.title}>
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

          <CaseSection index={5} title={copy.architecture.title}>
            <p className={lead}>{copy.architecture.lead}</p>
            <div className={`mt-8 p-4 sm:p-6 ${card}`}>
              <PipelineDiagram />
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

          <CaseSection index={6} title={copy.quality.title}>
            <p className={lead}>{copy.quality.lead}</p>
            <NumberedCards items={copy.quality.findings} />
          </CaseSection>

          <CaseSection index={7} title={copy.limits.title}>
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
