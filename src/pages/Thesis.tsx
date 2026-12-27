import CaseHeader, { ToolChips } from "../Components/caseStudy/CaseHeader";
import CaseSection from "../Components/caseStudy/CaseSection";
import CaseFooter from "../Components/caseStudy/CaseFooter";
import OddsRatioChart from "../Components/charts/OddsRatioChart";
import EarlyDetectionChart from "../Components/charts/EarlyDetectionChart";
import { ArrowUpRight, GitHubMark } from "../Components/icons";
import { buttonPrimary, buttonSecondary } from "../Components/ui";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";
import { formatNumber, formatPercent } from "../utils/format";
import {
  PORTAL_URL,
  THESIS_REPO_URL,
  kpis,
  models,
  nonProductiveMedian,
  segmentAuc,
} from "../data/thesis";
import portalShot from "../assets/Images/tesis-portal.webp";

const TOOLS = ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "SciPy", "matplotlib", "openpyxl", "HTML/CSS/JS"];

const card = "rounded-2xl border border-edge bg-ink-600/60";
const lead = "max-w-3xl text-base leading-relaxed text-mist sm:text-lg";

function Bullets({ items, dot = "bg-brand" }: { items: string[]; dot?: string }) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-mist sm:text-base">
          <span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Thesis() {
  const { lang, t } = useLanguage();
  const copy = t.caseStudy;
  useDocumentTitle(copy.docTitle);

  const fmt3 = (v: number) => formatNumber(v, lang, 3);
  const fmt4 = (v: number) => formatNumber(v, lang, 4);

  return (
    <main className="relative">
      <CaseHeader
        backTo="/#projects"
        eyebrow={copy.eyebrow}
        title={copy.title}
        subtitle={copy.subtitle}
        actions={
          <>
            <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
              {copy.ctaPortal}
              {copy.portalLang && <span className="text-xs font-normal text-white/70">({copy.portalLang})</span>}
              <ArrowUpRight />
            </a>
            <a href={THESIS_REPO_URL} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
              <GitHubMark />
              {t.common.viewCode}
            </a>
          </>
        }
        stats={[
          { value: formatNumber(kpis.cooperatives, lang), label: t.thesisFeature.kpiCooperatives },
          { value: formatNumber(kpis.liquidations, lang), label: t.thesisFeature.kpiLiquidations },
          { value: formatNumber(kpis.monthsAhead, lang), label: t.thesisFeature.kpiMonths },
          { value: formatNumber(kpis.aucCv, lang, 2), label: t.thesisFeature.kpiAuc },
        ]}
        meta={[
          { label: t.common.roleLabel, value: copy.roleValue },
          { label: copy.articleLabel, value: copy.articleValue },
          { label: t.common.toolsLabel, value: <ToolChips tools={TOOLS} /> },
        ]}
      />

      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <CaseSection index={1} title={copy.problem.title}>
            <div className={`space-y-5 ${lead}`}>
              {copy.problem.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </CaseSection>

          <CaseSection index={2} title={copy.data.title}>
            <div className={`space-y-5 ${lead}`}>
              {copy.data.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
              {copy.data.issues.map((issue, i) => (
                <li key={issue} className={`${card} p-5 text-sm leading-relaxed text-mist`}>
                  <span className="mb-3 flex h-7 w-7 items-center justify-center rounded-full border border-brand/40 bg-brand/10 font-display text-xs font-semibold text-brand-soft">
                    {i + 1}
                  </span>
                  {issue}
                </li>
              ))}
            </ul>
          </CaseSection>

          <CaseSection index={3} title={copy.method.title}>
            <ol className="relative max-w-3xl space-y-8 border-l border-edge-bright pl-7">
              {copy.method.steps.map((step) => (
                <li key={step.title} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] top-1.5 h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-ink-800"
                  />
                  <h3 className="font-display text-lg font-semibold text-chalk">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist sm:text-base">{step.text}</p>
                </li>
              ))}
            </ol>
          </CaseSection>

          <CaseSection index={4} title={copy.results.title}>
            <p className={lead}>{copy.results.lead}</p>

            <div className={`mt-8 overflow-x-auto ${card}`}>
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead>
                  <tr className="border-b border-edge text-xs uppercase tracking-wider text-dusk">
                    <th scope="col" className="whitespace-nowrap px-5 py-3 font-semibold">{copy.results.headModel}</th>
                    <th scope="col" className="whitespace-nowrap px-5 py-3 text-right font-semibold">{copy.results.headAucCv}</th>
                    <th scope="col" className="whitespace-nowrap px-5 py-3 text-right font-semibold">{copy.results.headAucTest}</th>
                    <th scope="col" className="whitespace-nowrap px-5 py-3 text-right font-semibold">{copy.results.headPrAuc}</th>
                    <th scope="col" className="whitespace-nowrap px-5 py-3 text-right font-semibold">{copy.results.headBrier}</th>
                    <th scope="col" className="whitespace-nowrap px-5 py-3 text-right font-semibold">{copy.results.headSensitivity}</th>
                  </tr>
                </thead>
                <tbody className="text-mist">
                  {models.map((m) => (
                    <tr key={m.key} className="border-b border-edge/60 last:border-0">
                      <th scope="row" className="whitespace-nowrap px-5 py-4 font-medium text-chalk">
                        {copy.results.modelNames[m.key]}
                        {m.key === "logit" && (
                          <span className="ml-2 rounded-full border border-brand/40 bg-brand/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-soft">
                            {copy.results.mainTag}
                          </span>
                        )}
                      </th>
                      <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">{fmt3(m.aucCv)}</td>
                      {/* 3 decimals: at 2, an upper bound of 0.9936 would print as a misleading "0.99"/"1.00". */}
                      <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">
                        {fmt3(m.aucTest)}{" "}
                        <span className="text-dusk">
                          ({fmt3(m.aucTestLow)}–{fmt3(m.aucTestHigh)})
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">{fmt3(m.prAucTest)}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">{fmt4(m.brier)}</td>
                      <td className="whitespace-nowrap px-5 py-4 text-right tabular-nums">{formatPercent(m.sensitivity, lang)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[copy.results.sensitivity, copy.results.prAuc].map((text) => (
                <p key={text} className={`${card} p-5 text-sm leading-relaxed text-mist`}>
                  {text}
                </p>
              ))}
            </div>
          </CaseSection>

          <CaseSection index={5} title={copy.drivers.title}>
            <p className={lead}>{copy.drivers.lead}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className={`${card} p-6`}>
                <p className="font-display text-4xl font-bold tracking-tight text-chalk sm:text-5xl">
                  {formatPercent(nonProductiveMedian.atRisk, lang)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{copy.drivers.statAtRisk}</p>
              </div>
              <div className={`${card} p-6`}>
                <p className="font-display text-4xl font-bold tracking-tight text-mist sm:text-5xl">
                  {formatPercent(nonProductiveMedian.rest, lang)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{copy.drivers.statRest}</p>
              </div>
            </div>

            <div className="mt-6">
              <OddsRatioChart />
            </div>
          </CaseSection>

          <CaseSection index={6} title={copy.anticipation.title}>
            <p className={lead}>{copy.anticipation.text}</p>
            <div className="mt-8">
              <EarlyDetectionChart />
            </div>

            {/* Three numbers don't need a chart: tiles, read left to right from largest to smallest cooperatives. */}
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-chalk">{copy.anticipation.segmentTitle}</h3>
              <dl className="mt-3 grid grid-cols-3 gap-3">
                {segmentAuc.map((s) => (
                  <div key={s.segment} className={`${card} flex flex-col-reverse justify-end px-4 py-4 sm:px-5`}>
                    <dt className="mt-1 text-xs text-mist sm:text-sm">
                      {copy.anticipation.segment} {s.segment}
                    </dt>
                    <dd className="font-display text-2xl font-bold tabular-nums tracking-tight text-chalk sm:text-3xl">
                      {formatNumber(s.auc, lang, 2)}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-dusk">{copy.anticipation.segmentNote}</p>
            </div>
          </CaseSection>

          <CaseSection index={7} title={copy.portal.title}>
            <p className={lead}>{copy.portal.text}</p>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
              <div>
                <Bullets items={copy.portal.bullets} />
                <p className="mt-6 rounded-2xl border border-brand/30 bg-brand/10 p-5 text-sm leading-relaxed text-chalk">
                  {copy.portal.dec2025}
                </p>
                <a href={PORTAL_URL} target="_blank" rel="noopener noreferrer" className={`mt-6 ${buttonSecondary}`}>
                  {copy.portal.cta}
                  {copy.portalLang && <span className="text-xs font-normal text-dusk">({copy.portalLang})</span>}
                  <ArrowUpRight />
                </a>
              </div>

              <a
                href={PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                className="group block overflow-hidden rounded-2xl border border-edge-bright bg-[#F5F3F9] shadow-[0_30px_80px_-30px_rgba(139,92,246,.55)]"
              >
                <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#E4E0EC] px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                </div>
                <img
                  src={portalShot}
                  alt={copy.portal.imgAlt}
                  loading="lazy"
                  className="w-full transition-transform duration-1000 group-hover:scale-[1.02]"
                />
              </a>
            </div>
          </CaseSection>

          <CaseSection index={8} title={copy.limits.title}>
            <div className="max-w-3xl">
              <Bullets items={copy.limits.bullets} dot="bg-dusk" />
            </div>
          </CaseSection>

          <CaseFooter nextTo="/dashboard-bancos" nextTitle={t.dashboardStudy.title} />
        </div>
      </div>
    </main>
  );
}

export default Thesis;
