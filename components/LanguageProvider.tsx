"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { portfolioContent } from "@/data/content";
import { siteCopy } from "@/data/site-copy";
import { LANGUAGE_STORAGE_KEY, type Locale } from "@/lib/locale";

type LanguageContextValue = typeof portfolioContent.en & {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: typeof siteCopy.en;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // English is also the server-rendered default, independent of browser language.
  const [locale, updateLocale] = useState<Locale>("en");

  useEffect(() => {
    try {
      updateLocale(localStorage.getItem(LANGUAGE_STORAGE_KEY) === "pt" ? "pt" : "en");
    } catch {
      // The English default and language switch work without persistent storage.
    }
    const sync = (event: StorageEvent) => {
      if (event.key === LANGUAGE_STORAGE_KEY || event.key === null) {
        updateLocale(event.newValue === "pt" ? "pt" : "en");
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
    document.documentElement.dataset.locale = locale;
    document.title = `${portfolioContent[locale].profile.name} — ${portfolioContent[locale].profile.role}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", siteCopy[locale].metadataDescription);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    updateLocale(next);
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, next); } catch { /* Keep the choice for this visit. */ }
  }, []);

  const value = useMemo(() => ({ locale, setLocale, copy: siteCopy[locale], ...portfolioContent[locale] }), [locale, setLocale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
