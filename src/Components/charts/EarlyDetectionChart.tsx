import { useState } from "react";
import { useElementWidth } from "../../hooks/useElementWidth";
import { useLanguage } from "../../i18n/context";
import { formatNumber } from "../../utils/format";
import { SERIES_COLOR, earlyDetection, kpis } from "../../data/thesis";
import ChartCard from "./ChartCard";
import { CHART_AXIS, CHART_GRID, CHART_SURFACE, CHART_TEXT } from "./theme";

const Y_DOMAIN: [number, number] = [0.5, 1];
const Y_TICKS = [0.5, 0.6, 0.7, 0.8, 0.9, 1];
const HEIGHT = 270;
const M = { top: 22, right: 16, bottom: 46, left: 34 };

/**
 * AUC 3 to 24 months before a cooperative stopped reporting. Points are evenly
 * spaced (the gaps are uneven: 3, 6, 9, 12, 18, 24) and the model's 12-month
 * horizon is marked, so the last two read as "beyond what it was trained for".
 * The y axis starts at 0.5 on purpose: that is a coin flip.
 */
function EarlyDetectionChart() {
  const { lang, t } = useLanguage();
  const copy = t.caseStudy.anticipation;
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  const plotW = Math.max(width - M.left - M.right, 120);
  const plotH = HEIGHT - M.top - M.bottom;
  const step = plotW / earlyDetection.length;
  const x = (i: number) => M.left + step * (i + 0.5);
  const y = (v: number) => M.top + (1 - (v - Y_DOMAIN[0]) / (Y_DOMAIN[1] - Y_DOMAIN[0])) * plotH;
  const fmt = (v: number) => formatNumber(v, lang, 2);

  const horizonIndex = earlyDetection.findIndex((d) => d.months === kpis.monthsAhead);
  // The horizon line sits between 12 and 18 months: past it, the model is extrapolating.
  const horizonX = (x(horizonIndex) + x(horizonIndex + 1)) / 2;
  const activePoint = active === null ? null : earlyDetection[active];

  return (
    <ChartCard
      title={copy.chartTitle}
      note={copy.chartNote}
      tableToggle={t.common.tableToggle}
      table={{
        head: [copy.axisTitle, "AUC"],
        rows: earlyDetection.map((row) => [row.months, fmt(row.auc)]),
      }}
    >
      <div ref={ref} className="relative">
        <svg width={width} height={HEIGHT} role="img" aria-label={copy.chartTitle} className="block overflow-visible">
          {/* Beyond-horizon band: a faint wash, so the two last points read as extrapolation. */}
          <rect x={horizonX} y={M.top} width={M.left + plotW - horizonX} height={plotH} fill="#ffffff" fillOpacity={0.025} />

          {Y_TICKS.map((tick) => (
            <g key={tick}>
              <line
                x1={M.left}
                x2={M.left + plotW}
                y1={y(tick)}
                y2={y(tick)}
                stroke={tick === Y_DOMAIN[0] ? CHART_AXIS : CHART_GRID}
              />
              <text
                x={M.left - 8}
                y={y(tick) + 4}
                fontSize={11}
                textAnchor="end"
                fill={CHART_TEXT}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {formatNumber(tick, lang, 1)}
              </text>
            </g>
          ))}
          <text x={M.left + 4} y={y(0.5) - 6} fontSize={10} fill={CHART_TEXT}>
            {copy.chance}
          </text>

          <line x1={horizonX} x2={horizonX} y1={M.top - 8} y2={M.top + plotH} stroke={CHART_AXIS} />
          <text x={horizonX - 6} y={M.top - 10} fontSize={10} textAnchor="end" fill={CHART_TEXT}>
            {copy.horizon}
          </text>

          {active !== null && (
            <line x1={x(active)} x2={x(active)} y1={M.top} y2={M.top + plotH} stroke={CHART_AXIS} />
          )}

          <polyline
            points={earlyDetection.map((row, i) => `${x(i)},${y(row.auc)}`).join(" ")}
            fill="none"
            stroke={SERIES_COLOR}
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {earlyDetection.map((row, i) => (
            <circle
              key={row.months}
              cx={x(i)}
              cy={y(row.auc)}
              r={active === i ? 6 : 4.5}
              fill={SERIES_COLOR}
              stroke={CHART_SURFACE}
              strokeWidth={2}
            />
          ))}

          {/* Selective labels: the best point, the horizon and the farthest. */}
          {[0, horizonIndex, earlyDetection.length - 1].map((i) => (
            <text
              key={i}
              x={x(i)}
              y={y(earlyDetection[i].auc) - 12}
              fontSize={11}
              textAnchor="middle"
              fill="#EDEBF2"
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {fmt(earlyDetection[i].auc)}
            </text>
          ))}

          {earlyDetection.map((row, i) => (
            <text
              key={row.months}
              x={x(i)}
              y={HEIGHT - M.bottom + 18}
              fontSize={12}
              textAnchor="middle"
              fill={CHART_TEXT}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {row.months}
            </text>
          ))}
          <text x={M.left + plotW / 2} y={HEIGHT - 6} fontSize={11} textAnchor="middle" fill={CHART_TEXT}>
            {copy.axisTitle}
          </text>

          {/* Hit targets: one full-height band per point. */}
          {earlyDetection.map((row, i) => (
            <rect
              key={row.months}
              x={M.left + step * i}
              y={M.top}
              width={step}
              height={plotH}
              fill="transparent"
              tabIndex={0}
              aria-label={`${row.months} ${copy.monthsBefore}: AUC ${fmt(row.auc)}`}
              onPointerEnter={() => setActive(i)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="outline-none"
            />
          ))}
        </svg>

        {activePoint && active !== null && (
          <div
            role="status"
            className="pointer-events-none absolute z-10 rounded-lg border border-edge-bright bg-ink-500 px-3 py-2 text-xs text-chalk shadow-[0_12px_30px_-12px_rgba(0,0,0,.8)]"
            style={{
              left: Math.min(Math.max(x(active) - 70, 0), Math.max(width - 140, 0)),
              top: M.top + plotH - 52,
            }}
          >
            <p className="text-mist">
              {activePoint.months} {copy.monthsBefore}
            </p>
            <p className="tabular-nums">AUC {fmt(activePoint.auc)}</p>
          </div>
        )}
      </div>
    </ChartCard>
  );
}

export default EarlyDetectionChart;
