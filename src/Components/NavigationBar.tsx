import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "../i18n/context";
import { CV_URL } from "../data/site";

// Below `sm` only the two key links stay, so the bar plus the language toggle
// fits a 360px phone; About and the CV are still one scroll away on Home.
// The CV is a file download, so it is a plain <a>, not a router link.
const links = [
  { key: "projects", to: "/#projects", mobile: true, file: false },
  { key: "about", to: "/#about", mobile: false, file: false },
  { key: "cv", to: CV_URL, mobile: false, file: true },
  { key: "contact", to: "/contact", mobile: true, file: false },
] as const;

const linkClass =
  "group relative block px-2 py-1.5 text-sm font-medium text-mist transition-colors duration-500 hover:text-chalk sm:px-3";

function NavigationBar() {
  const [scrolled, setScrolled] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled
          ? "border-b border-edge bg-ink-800/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="group shrink-0 whitespace-nowrap font-display text-base font-bold tracking-wide text-chalk sm:text-lg"
        >
          JBalda
          <span className="ml-0.5 inline-block text-brand transition-transform duration-500 group-hover:translate-x-1">
            .
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <ul className="flex items-center gap-1 sm:gap-2">
            {links.map((link) => (
              <li key={link.to} className={link.mobile ? undefined : "hidden sm:block"}>
                {link.file ? (
                  <a href={link.to} download className={linkClass}>
                    {t.nav[link.key]}
                    <Underline />
                  </a>
                ) : (
                  <Link to={link.to} className={linkClass}>
                    {t.nav[link.key]}
                    <Underline />
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <LanguageToggle />
        </div>
      </nav>
    </header>
  );
}

function Underline() {
  return (
    <span className="absolute inset-x-2 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-brand to-spark transition-transform duration-500 group-hover:scale-x-100 sm:inset-x-3" />
  );
}

export default NavigationBar;
