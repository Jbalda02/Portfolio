import type { ReactNode } from "react";
import { CHART_SURFACE } from "./theme";

export type LegendItem = { label: string; color: string };

type ChartCardProps = {
  title: string;
  note?: string;
  legend?: LegendItem[];
  /** Same numbers as the chart, so nothing depends on reading colour or hovering. */
  table: { head: string[]; rows: (string | number)[][] };
  tableToggle: string;
  children: ReactNode;
};

function ChartCard({ title, note, legend, table, tableToggle, children }: ChartCardProps) {
  return (
    <figure className="rounded-2xl border border-edge bg-ink-600 p-5 sm:p-6">
      <figcaption>
        <h3 className="font-display text-base font-semibold leading-snug text-chalk sm:text-lg">
          {title}
        </h3>
        {note && <p className="mt-1 text-xs leading-relaxed text-mist sm:text-sm">{note}</p>}
      </figcaption>

      {legend && legend.length > 1 && (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {legend.map((item) => (
            <li key={item.label} className="flex items-center gap-2 text-xs text-mist sm:text-sm">
              <svg width="18" height="10" aria-hidden="true">
                <line x1="1" y1="5" x2="17" y2="5" stroke={item.color} strokeWidth="2" strokeLinecap="round" />
                <circle cx="9" cy="5" r="3.5" fill={item.color} stroke={CHART_SURFACE} strokeWidth="1.5" />
              </svg>
              {item.label}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-5">{children}</div>

      <details className="group mt-5 border-t border-edge pt-4">
        <summary className="cursor-pointer list-none text-xs font-semibold text-mist transition-colors duration-500 hover:text-brand-soft [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-1.5">
            <svg
              className="h-3.5 w-3.5 transition-transform duration-300 group-open:rotate-90"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
            {tableToggle}
          </span>
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-xs text-mist">
            <thead>
              <tr className="border-b border-edge">
                {table.head.map((cell) => (
                  <th key={cell} scope="col" className="py-2 pr-3 font-semibold text-chalk">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i} className="border-b border-edge/60 last:border-0">
                  {row.map((cell, j) => (
                    <td key={j} className={`py-2 pr-3 ${j > 0 ? "tabular-nums" : ""}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

export default ChartCard;
