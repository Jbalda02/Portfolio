import type { Language } from "../i18n/translations";

const LOCALES: Record<Language, string> = { en: "en-US", es: "es-EC" };

/** Locale-aware number: 13,207 / 0.91 in English, 13.207 / 0,91 in Spanish. */
export function formatNumber(value: number, lang: Language, digits = 0): string {
  const options: Record<string, unknown> = {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    // es-EC skips the separator on 4-digit numbers by default; force it so
    // 13.207 and 2.400 read the same way. (Typed loosely: older TS DOM libs
    // only know `useGrouping` as a boolean.)
    useGrouping: "always",
  };
  return new Intl.NumberFormat(LOCALES[lang], options as Intl.NumberFormatOptions).format(value);
}

/** 0.733 -> "73%" */
export function formatPercent(value: number, lang: Language, digits = 0): string {
  return `${formatNumber(value * 100, lang, digits)}%`;
}
