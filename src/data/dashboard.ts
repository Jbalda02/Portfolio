/*
 * Figures from the bank-risk dashboard project, copied from its README and docs:
 *   dashboard-interdebancos/README.md, docs/calidad.md, docs/dashboard.md
 * Screenshots are the four pages of docs/img/dashboard_bancos_ec.pdf (Power BI export).
 */

import resumen from "../assets/Images/bancos/resumen.webp";
import calidad from "../assets/Images/bancos/calidad.webp";
import rentabilidad from "../assets/Images/bancos/rentabilidad.webp";
import comparador from "../assets/Images/bancos/comparador.webp";

export const DASHBOARD_REPO_URL = "https://github.com/Jbalda02/dashboard-interdebancos";
export const DASHBOARD_PDF_URL = `${DASHBOARD_REPO_URL}/blob/main/docs/img/dashboard_bancos_ec.pdf`;

export const kpis = {
  banks: 23,
  files: 145,
  balances: 4233909,
  recalculated: 24858,
  tests: 89,
  views: 10,
  pages: 4,
};

/** Dashboard pages, in report order. Keys match `dashboardStudy.dashboard.pages`. */
export const pages = [
  { key: "resumen", image: resumen },
  { key: "calidad", image: calidad },
  { key: "rentabilidad", image: rentabilidad },
  { key: "comparador", image: comparador },
] as const;

export type PageKey = (typeof pages)[number]["key"];

export const STACK = ["Python", "pandas", "PostgreSQL 18", "SQL", "Docker", "Power BI", "DAX", "pytest"];
