import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "./icons";
import { useLanguage } from "../i18n/context";
import { pages } from "../data/dashboard";

/**
 * The four Power BI pages behind tabs: one large screenshot at a time, with
 * what the page answers underneath. Arrow keys move between tabs (WAI-ARIA
 * tabs pattern), and every page can be opened at full size.
 */
function DashboardGallery() {
  const { t } = useLanguage();
  const copy = t.dashboardStudy.dashboard;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const page = pages[active];
  const text = copy.pages[page.key];

  // On narrow screens the tab bar scrolls sideways: keep the chosen tab in view.
  const select = (i: number) => {
    setActive(i);
    tabRefs.current[i]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + pages.length) % pages.length;
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-edge bg-ink-600/60">
      <div
        role="tablist"
        aria-label={copy.title}
        onKeyDown={onKeyDown}
        className="flex gap-1 overflow-x-auto border-b border-edge p-2"
      >
        {pages.map((p, i) => {
          const selected = i === active;
          return (
            <button
              key={p.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`dash-tab-${p.key}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls="dash-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => select(i)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-300 ${
                selected ? "bg-brand text-white" : "text-mist hover:bg-ink-500 hover:text-chalk"
              }`}
            >
              <span className="mr-1.5 tabular-nums opacity-60">{i + 1}</span>
              {copy.pages[p.key].tab}
            </button>
          );
        })}
      </div>

      <div id="dash-panel" role="tabpanel" aria-labelledby={`dash-tab-${page.key}`}>
        <a
          href={page.image}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block bg-[#EEF2F6]"
          aria-label={`${copy.zoom}: ${text.title}`}
        >
          {/* All four images share a 16:9 box, so switching tabs never shifts the page. */}
          <img
            key={page.key}
            src={page.image}
            alt={`${copy.imgAlt} ${text.title}`}
            width={1600}
            height={900}
            className="aspect-video w-full animate-fade-up object-cover [animation-duration:400ms]"
          />
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink-900/80 px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:py-1.5 sm:text-xs text-chalk backdrop-blur transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
            {copy.zoom}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </a>
        <div className="border-t border-edge p-5 sm:p-6">
          <h3 className="font-display text-lg font-semibold text-chalk">{text.title}</h3>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-mist sm:text-base">{text.text}</p>
        </div>
      </div>

      {/* Preload the other pages so switching tabs is instant. */}
      <div hidden>
        {pages.map((p) => (p.key === page.key ? null : <img key={p.key} src={p.image} alt="" />))}
      </div>
    </div>
  );
}

export default DashboardGallery;
