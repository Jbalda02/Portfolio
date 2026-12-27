import { Link } from "react-router-dom";
import Reveal from "../Reveal";
import { ArrowRight } from "../icons";
import { buttonPrimary } from "../ui";
import { useLanguage } from "../../i18n/context";

type CaseFooterProps = { nextTo: string; nextTitle: string };

/** End of a case study: a link to the other main project, then the contact call to action. */
function CaseFooter({ nextTo, nextTitle }: CaseFooterProps) {
  const { t } = useLanguage();

  return (
    <>
      <section className="border-t border-edge py-14 sm:py-16">
        <Reveal>
          <Link
            to={nextTo}
            className="group flex items-center justify-between gap-6 rounded-3xl border border-edge bg-ink-600/60 p-6 transition-colors duration-500 hover:border-brand/60 sm:p-8"
          >
            <span>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">{t.common.otherProject}</span>
              <span className="mt-2 block font-display text-xl font-bold leading-snug tracking-tight text-chalk sm:text-2xl">
                {nextTitle}
              </span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-edge-bright text-chalk transition-colors duration-500 group-hover:border-brand group-hover:text-brand-soft">
              <ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-0.5" />
            </span>
          </Link>
        </Reveal>
      </section>

      <section className="border-t border-edge py-16 text-center sm:py-24">
        <Reveal>
          <p className="font-display text-2xl font-bold tracking-tight text-chalk sm:text-3xl">{t.common.next}</p>
          <Link to="/contact" className={`mt-8 ${buttonPrimary}`}>
            {t.common.nextCta}
          </Link>
        </Reveal>
      </section>
    </>
  );
}

export default CaseFooter;
