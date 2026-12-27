import { useState } from "react";
import { useElementWidth } from "../../hooks/useElementWidth";
import { useLanguage } from "../../i18n/context";
import { formatNumber } from "../../utils/format";
import { SERIES_COLOR, oddsRatios } from "../../data/thesis";
import ChartCard from "./ChartCard";
import { CHART_AXIS, CHART_GRID, CHART_SURFACE, CHART_TEXT } from "./theme";

const DOMAIN: [number, number] = [0.5, 3];
const TICKS = [0.5, 0.75, 1, 1.5, 2, 3];
const ROW_H = 50;
const AXIS_H = 34;
const PAD_X = 8;

/**
 * Forest plot: one row per variable, the odds ratio with its 95% interval.
 * Log scale, because an odds ratio of 0.5 is as strong as one of 2.
 */
function OddsRatioChart() {
  const { lang, t } = useLanguage();
  const copy = t.caseStudy.drivers;
  const [ref, width] = useElementWidth<HTMLDivElement>();
  const [active, setActive] = useState<number | null>(null);

  const plotW = Math.max(width - PAD_X * 2, 120);
  const [lo, hi] = DOMAIN.map(Math.log);
  const x = (v: number) => PAD_X + ((Math.log(v) - lo) / (hi - lo)) * plotW;
  const height = oddsRatios.length * ROW_H + AXIS_H;
  const labelSize = width < 420 ? 12 : 13;

  const fmt = (v: number) => formatNumber(v, lang, 2);
  const interval = ([or, low, high]: [number, number, number]) =>
    `${fmt(or)} (${fmt(low)}–${fmt(high)})`;

  const activeRow = active === null ? null : oddsRatios[active];

  return (
    <ChartCard
      title={copy.chartTitle}
      note={copy.chartNote}
      tableToggle={t.common.tableToggle}
      table={{
        head: ["", lang === "es" ? "Odds ratio (IC 95%)" : "Odds ratio (95% CI)"],
        rows: oddsRatios.map((row) => [copy.variables[row.key], interval(row.value)]),
      }}
    >
      <div ref={ref} className="relative">
        <svg width={width} height={height} role="img" aria-label={copy.chartTitle} className="block overflow-visible">
          {TICKS.map((tick) => (
            <line
              key={tick}
              x1={x(tick)}
              x2={x(tick)}
              y1={18}
              y2={height - AXIS_H}
              stroke={tick === 1 ? CHART_AXIS : CHART_GRID}
            />
          ))}

          {oddsRatios.map((row, i) => {
            const top = i * ROW_H;
            const isActive = active === i;
            const [or, low, high] = row.value;
            return (
              <g
                key={row.key}
                tabIndex={0}
                onPointerEnter={() => setActive(i)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className="outline-none"
              >
                {/* Hit target: the whole row, far bigger than the mark. */}
                <rect x={0} y={top} width={width} height={ROW_H} rx={8} fill="#ffffff" fillOpacity={isActive ? 0.035 : 0} />
                {/* Surface-coloured halo knocks the gridlines out behind the label. */}
                <text
                  x={PAD_X}
                  y={top + 15}
                  fontSize={labelSize}
                  fill={isActive ? "#EDEBF2" : CHART_TEXT}
                  stroke={CHART_SURFACE}
                  strokeWidth={5}
                  strokeLinejoin="round"
                  style={{ paintOrder: "stroke" }}
                >
                  {copy.variables[row.key]}
                </text>
                <line
                  x1={x(low)}
                  x2={x(high)}
                  y1={top + 33}
                  y2={top + 33}
                  stroke={SERIES_COLOR}
                  strokeWidth={2}
                  strokeLinecap="round"
                />
                <circle cx={x(or)} cy={top + 33} r={5} fill={SERIES_COLOR} stroke={CHART_SURFACE} strokeWidth={2} />
              </g>
            );
          })}

          <line x1={PAD_X} x2={PAD_X + plotW} y1={height - AXIS_H} y2={height - AXIS_H} stroke={CHART_AXIS} />
          {TICKS.map((tick) => (
            <text
              key={tick}
              x={x(tick)}
              y={height - AXIS_H + 16}
              fontSize={11}
              textAnchor="middle"
              fill={CHART_TEXT}
              style={{ fontVariantNumeric: "tabular-nums" }}
            >
              {formatNumber(tick, lang, tick === 0.75 ? 2 : tick % 1 ? 1 : 0)}
            </text>
          ))}
          <text x={x(1)} y={height - 2} fontSize={10} textAnchor="middle" fill={CHART_TEXT}>
            {copy.noEffect}
          </text>
        </svg>

        {activeRow && active !== null && (
          <div
            role="status"
            className="pointer-events-none absolute z-10 rounded-lg border border-edge-bright bg-ink-500 px-3 py-2 text-xs text-chalk shadow-[0_12px_30px_-12px_rgba(0,0,0,.8)]"
            style={{
              left: Math.max(Math.min(x(activeRow.value[2]) + 12, width - 150), 0),
              top: active * ROW_H + 22,
            }}
          >
            <span className="tabular-nums">{interval(activeRow.value)}</span>
          </div>
        )}
      </div>
    </ChartCard>
  );
}

export default OddsRatioChart;
