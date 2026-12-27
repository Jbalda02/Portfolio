import { Check } from "./icons";
import { useLanguage } from "../i18n/context";
import { formatNumber } from "../utils/format";
import { kpis } from "../data/dashboard";

type Step = { key: keyof ReturnType<typeof useLanguage>["t"]["pipeline"]; detail: string; done: boolean };

/**
 * The bank dashboard's data flow, from the regulator's portal to Power BI.
 * Finished stages carry a check; the two still to build are dashed. Stacks
 * vertically, so it reads the same on a phone and inside a feature card.
 */
function PipelineDiagram({ wide = false }: { wide?: boolean }) {
  const { lang, t } = useLanguage();
  const copy = t.pipeline;

  const steps: Step[] = [
    { key: "source", detail: "superbancos.gob.ec", done: true },
    { key: "ingest", detail: `${kpis.files} ${lang === "es" ? "archivos" : "files"} · SHA-256`, done: true },
    { key: "staging", detail: "PostgreSQL 18 · Docker", done: true },
    { key: "star", detail: `${formatNumber(kpis.balances / 1e6, lang, 1)} M · ${lang === "es" ? "saldos" : "balances"}`, done: true },
    { key: "quality", detail: lang === "es" ? "0 diferencias" : "0 mismatches", done: true },
    { key: "views", detail: lang === "es" ? "Fase 4" : "Phase 4", done: false },
    { key: "powerbi", detail: lang === "es" ? "Fase 5" : "Phase 5", done: false },
  ];

  return (
    <ol className={`relative ${wide ? "grid gap-3 sm:grid-cols-2" : "space-y-2"}`}>
      {steps.map((step) => (
        <li
          key={step.key}
          className={`relative flex items-center gap-3 rounded-xl border px-3.5 py-2.5 ${
            step.done ? "border-edge-bright bg-ink-500/70" : "border-dashed border-edge-bright bg-transparent"
          }`}
        >
          <span
            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
              step.done ? "bg-brand/20 text-brand-soft" : "border border-dashed border-dusk text-dusk"
            }`}
          >
            {step.done && <Check className="h-3.5 w-3.5" />}
          </span>
          <span className="min-w-0 flex-1">
            <span className={`block text-sm font-semibold ${step.done ? "text-chalk" : "text-mist"}`}>{copy[step.key]}</span>
            <span className="block truncate font-mono text-[11px] text-dusk">{step.detail}</span>
          </span>
          <span
            className={`shrink-0 text-[10px] font-semibold uppercase tracking-wider ${
              step.done ? "text-brand-soft" : "text-amber-200"
            }`}
          >
            {step.done ? copy.done : copy.pending}
          </span>
        </li>
      ))}
    </ol>
  );
}

export default PipelineDiagram;
