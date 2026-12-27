/*
 * Figures from the thesis (12-month horizon), copied from its outputs so the
 * portfolio never drifts from what the thesis reports:
 *   prediccion-liquidacion-coac-ecuador/README.md
 *   datos/procesados/modelos/graficos/tablas/*.csv
 *   Tesis/docs/cifras_horizonte_12_meses.md
 * Kept at the CSVs' 4 decimals: pre-rounding here and rounding again on display
 * can shift the last digit. If the models are retrained, update the numbers here.
 */

/** Public URL of the thesis portal, served as a static file from /public. */
export const PORTAL_URL = "/alerta-coac.html";
export const THESIS_REPO_URL = "https://github.com/Jbalda02/prediccion-liquidacion-coac-ecuador";

export const kpis = {
  cooperatives: 578,
  observations: 13207,
  liquidations: 51,
  monthsAhead: 12,
  aucCv: 0.9018,
};

export type ModelRow = {
  key: "logit" | "random_forest" | "xgboost";
  aucCv: number;
  aucTest: number;
  aucTestLow: number;
  aucTestHigh: number;
  prAucTest: number;
  brier: number;
  sensitivity: number;
};

/** AUC in cross-validation is the pooled out-of-fold figure the thesis reports. */
export const models: ModelRow[] = [
  { key: "logit", aucCv: 0.9018, aucTest: 0.8786, aucTestLow: 0.7363, aucTestHigh: 0.9914, prAucTest: 0.2415, brier: 0.0149, sensitivity: 0.85 },
  { key: "random_forest", aucCv: 0.8957, aucTest: 0.8723, aucTestLow: 0.7095, aucTestHigh: 0.9881, prAucTest: 0.1728, brier: 0.014, sensitivity: 0.75 },
  { key: "xgboost", aucCv: 0.8973, aucTest: 0.8627, aucTestLow: 0.6745, aucTestHigh: 0.9936, prAucTest: 0.2619, brier: 0.0138, sensitivity: 0.75 },
];

/** Share of quarters "at risk" in the test set: the PR-AUC baseline. */
export const baseRateTest = 0.016;

export type VariableKey =
  | "nonProductive"
  | "roe"
  | "efficiency"
  | "roeMissing"
  | "coverageMissing";

/** Logistic regression odds ratio per 1 standard deviation: [OR, CI95 low, CI95 high]. */
export const oddsRatios: { key: VariableKey; value: [number, number, number] }[] = [
  { key: "nonProductive", value: [2.1005, 1.8175, 2.4877] },
  { key: "coverageMissing", value: [1.4118, 1.1364, 1.6926] },
  { key: "roeMissing", value: [1.1409, 1.0178, 1.2577] },
  { key: "efficiency", value: [0.7409, 0.562, 0.9251] },
  { key: "roe", value: [0.7041, 0.5871, 0.8594] },
];

/**
 * Logistic regression AUC (cross-validation) by months before the cooperative
 * stopped reporting. 3–12 months from deteccion_anticipada.csv; 18 and 24
 * months (beyond the model's horizon) from cifras_horizonte_12_meses.md, which
 * reports them at 2 decimals.
 */
export const earlyDetection = [
  { months: 3, auc: 0.9271 },
  { months: 6, auc: 0.9027 },
  { months: 9, auc: 0.907 },
  { months: 12, auc: 0.8638 },
  { months: 18, auc: 0.86 },
  { months: 24, auc: 0.84 },
];

/** Logistic regression AUC by SEPS segment (1 = largest, 5 = smallest). */
export const segmentAuc = [
  { segment: "1–3", auc: 0.97 },
  { segment: "4", auc: 0.93 },
  { segment: "5", auc: 0.81 },
];

/** Median non-productive assets / total assets: quarters at risk vs. the rest (base_modelo.csv). */
export const nonProductiveMedian = { atRisk: 0.515, rest: 0.1023 };

/** The model applied to the December 2025 cut-off (377 cooperatives reporting). */
export const dec2025 = { total: 377, low: 345, medium: 19, high: 13 };

/** Single series colour, validated for contrast on the dark card surface. */
export const SERIES_COLOR = "#9085e9";
