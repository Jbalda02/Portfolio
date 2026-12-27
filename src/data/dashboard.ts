/*
 * Figures from the bank-risk dashboard project, copied from its documentation:
 *   dashboard-interdebancos/docs/fuentes.md, ingesta.md, modelo.md, calidad.md
 * The repository will be published on GitHub; update the URL if its name changes.
 */

export const DASHBOARD_REPO_URL = "https://github.com/Jbalda02/dashboard-interdebancos";

export const kpis = {
  banks: 24,
  files: 145,
  balances: 4233909,
  recalculated: 24858,
};

/** Project phases, in order. `done` ones are in the repository today. */
export type PhaseStatus = "done" | "next" | "planned";
export const phases: { key: "sources" | "ingest" | "model" | "quality" | "views" | "powerbi"; status: PhaseStatus }[] = [
  { key: "sources", status: "done" },
  { key: "ingest", status: "done" },
  { key: "model", status: "done" },
  { key: "quality", status: "done" },
  { key: "views", status: "next" },
  { key: "powerbi", status: "planned" },
];

export const STACK = ["Python", "PostgreSQL 18", "SQL", "Docker", "pytest", "openpyxl", "psycopg", "Power BI"];
