"use client";

import { useLanguage } from "@/components/LanguageProvider";

export default function LanguageToggle() {
  const { locale, setLocale, copy } = useLanguage();
  return (
    <button className="language-toggle" type="button" onClick={() => setLocale(locale === "en" ? "pt" : "en")} aria-label={copy.switchLanguage} title={copy.switchLanguage}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c-4 4-4 14 0 18M12 3c4 4 4 14 0 18" /></svg>
      <span lang={locale === "en" ? "pt-BR" : "en"}>{locale === "en" ? "PT" : "EN"}</span>
    </button>
  );
}
