export const locales = ["en", "ru", "uz"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A string translated into every supported language. */
export type L = Record<Locale, string>;

export const localeLabels: Record<Locale, string> = { en: "EN", ru: "RU", uz: "UZ" };
export const localeNames: Record<Locale, string> = { en: "English", ru: "Русский", uz: "Oʻzbekcha" };
export const htmlLang: Record<Locale, string> = { en: "en", ru: "ru", uz: "uz-Latn" };

export function isLocale(x: string): x is Locale {
  return (locales as readonly string[]).includes(x);
}

/**
 * Numbers formatted the way each language expects (1,248 · 1 248 · 1,5).
 * Hand-rolled instead of Intl so server and browser output are byte-identical
 * (ICU versions differ in which space character they use).
 */
export function fmt(n: number, locale: Locale) {
  const [int, dec] = String(Math.abs(n)).split(".");
  const sep = locale === "en" ? "," : "\u00A0";
  const grouped = int.length > 4 || (locale === "en" && int.length > 3) ? int.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : int;
  return (n < 0 ? "−" : "") + grouped + (dec ? (locale === "en" ? "." : ",") + dec : "");
}
