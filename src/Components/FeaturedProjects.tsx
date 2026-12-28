import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import ProjectFeature from "./ProjectFeature";
import { ArrowRight, ArrowUpRight, GitHubMark } from "./icons";
import { buttonPrimary, buttonSecondary } from "./ui";
import { useLanguage } from "../i18n/context";
import { formatNumber } from "../utils/format";
import * as thesis from "../data/thesis";
import * as dashboard from "../data/dashboard";
import portalShot from "../assets/Images/tesis-portal.webp";

/** The two main projects: the thesis and the bank-risk dashboard. */
function FeaturedProjects() {
  const { lang, t } = useLanguage();
  const th = t.thesisFeature;
  const db = t.dashboardFeature;

  return (
    <section id="projects" className="relative px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand">{t.featured.eyebrow}</p>
          <h2 className="max-w-2xl font-display text-2xl font-bold tracking-tight text-chalk sm:text-3xl">
            {t.featured.title}
          </h2>
          <p className="mb-12 mt-4 max-w-2xl text-sm leading-relaxed text-mist sm:text-base">{t.featured.intro}</p>
        </Reveal>

        <div className="space-y-8">
          <ProjectFeature
            index={1}
            tag={th.tag}
            title={th.title}
            summary={th.summary}
            tools={["Python", "pandas", "scikit-learn", "XGBoost", "matplotlib"]}
            actions={
              <>
                <Link to="/tesis" className={buttonPrimary}>
                  {th.ctaCase}
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
                <a href={thesis.PORTAL_URL} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                  {th.ctaPortal}
                  {th.portalLang && <span className="text-xs font-normal text-dusk">({th.portalLang})</span>}
                  <ArrowUpRight />
                </a>
                <a
                  href={thesis.THESIS_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-2 py-3 text-sm font-semibold text-mist transition-colors duration-500 hover:text-chalk"
                >
                  <GitHubMark />
                  GitHub
                </a>
              </>
            }
            visual={
              // Portal screenshot in a light frame: the portal itself is a paper-white design.
              <a
                href={thesis.PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                className="group block overflow-hidden rounded-2xl border border-edge-bright bg-[#F5F3F9] shadow-[0_30px_80px_-30px_rgba(139,92,246,.55)] transition-transform duration-700 hover:-translate-y-1"
              >
                <div className="flex items-center gap-1.5 border-b border-black/10 bg-[#E4E0EC] px-3 py-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                </div>
                <img
                  src={portalShot}
                  alt={th.imgAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.03]"
                />
              </a>
            }
            stats={[
              { value: formatNumber(thesis.kpis.cooperatives, lang), label: th.kpiCooperatives },
              { value: formatNumber(thesis.kpis.liquidations, lang), label: th.kpiLiquidations },
              { value: formatNumber(thesis.kpis.monthsAhead, lang), label: th.kpiMonths },
              { value: formatNumber(thesis.kpis.aucCv, lang, 2), label: th.kpiAuc },
            ]}
          />

          <ProjectFeature
            index={2}
            reversed
            tag={db.tag}
            title={db.title}
            summary={db.summary}
            tools={["Python", "PostgreSQL", "SQL", "Docker", "Power BI", "DAX"]}
            actions={
              <>
                <Link to="/dashboard-bancos" className={buttonPrimary}>
                  {db.ctaCase}
                  <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                </Link>
                <a href={dashboard.DASHBOARD_REPO_URL} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                  <GitHubMark />
                  {t.common.viewCode}
                </a>
              </>
            }
            visual={
              <Link
                to="/dashboard-bancos"
                tabIndex={-1}
                className="group block overflow-hidden rounded-2xl border border-edge-bright bg-[#EEF2F6] shadow-[0_30px_80px_-30px_rgba(139,92,246,.55)] transition-transform duration-700 hover:-translate-y-1"
              >
                <img
                  src={dashboard.pages[0].image}
                  alt={db.imgAlt}
                  loading="lazy"
                  width={1600}
                  height={900}
                  className="aspect-video w-full object-cover transition-transform duration-1000 group-hover:scale-[1.03]"
                />
              </Link>
            }
            stats={[
              { value: formatNumber(dashboard.kpis.banks, lang), label: db.kpiBanks },
              { value: `${formatNumber(dashboard.kpis.balances / 1e6, lang, 1)} M`, label: db.kpiBalances },
              { value: formatNumber(dashboard.kpis.recalculated, lang), label: db.kpiRecalculated },
              { value: formatNumber(dashboard.kpis.tests, lang), label: db.kpiTests },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

export default FeaturedProjects;
