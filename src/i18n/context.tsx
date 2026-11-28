"use client";
import { createContext, useContext, useEffect } from "react";
import { type L, type Locale, htmlLang } from "./config";
import { dictionaries, type Dict } from "./dictionary";

interface Ctx { locale: Locale; t: Dict; tr: (s: L) => string; href: (path: string) => string }
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  useEffect(() => { document.documentElement.lang = htmlLang[locale]; }, [locale]);
  const value: Ctx = {
    locale,
    t: dictionaries[locale],
    tr: (s) => s[locale],
    href: (path) => `/${locale}${path === "/" ? "" : path}/`.replace(/\/+$/, "/").replace(/\/\/+/g, "/"),
  };
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const c = useContext(I18nContext);
  if (!c) throw new Error("useI18n must be used inside I18nProvider");
  return c;
}
