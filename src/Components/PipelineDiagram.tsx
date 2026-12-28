import { useLanguage } from "../i18n/context";
import { formatNumber } from "../utils/format";
import { kpis } from "../data/dashboard";

type StepKey = keyof ReturnType<typeof useLanguage>["t"]["pipeline"];

/**
 * The bank dashboard's data flow, from the regulator's portal to Power BI:
 * numbered stages in reading order, one column on phones, two on wider screens.
 */
function PipelineDiagram() {
  const { lang, t } = useLanguage();
  const es = lang === "es";

  const steps: { key: StepKey; detail: string }[] = [
    { key: "source", detail: "superbancos.gob.ec" },
    { key: "ingest", detail: `${kpis.files} ${es ? "archivos" : "files"} · SHA-256` },
    { key: "staging", detail: "PostgreSQL 18 · Docker" },
    { key: "star", detail: `${formatNumber(kpis.balances / 1e6, lang, 1)} M ${es ? "saldos" : "balances"}` },
    { key: "quality", detail: es ? "0 diferencias" : "0 mismatches" },
    { key: "views", detail: `${kpis.views} ${es ? "vistas" : "views"}` },
    { key: "powerbi", detail: `${kpis.pages} ${es ? "páginas" : "pages"} · DAX` },
  ];

  return (
    <ol className="grid gap-3 sm:grid-cols-2">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        return (
          <li
            key={step.key}
            className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 ${
              last ? "border-brand/50 bg-brand/10" : "border-edge-bright bg-ink-500/70"
            }`}
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/20 font-display text-[11px] font-semibold tabular-nums text-brand-soft">
              {i + 1}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-chalk">{t.pipeline[step.key]}</span>
              <span className="block truncate font-mono text-[11px] text-dusk">{step.detail}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default PipelineDiagram;
