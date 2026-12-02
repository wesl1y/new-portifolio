"use client";

import { useLanguage } from "@/components/LanguageProvider";
import SegmentedControl from "@/components/SegmentedControl";

export default function LanguageToggle() {
  const { locale, setLocale, copy } = useLanguage();
  return (
    <SegmentedControl className="language-toggle" label={copy.language} value={locale} onChange={next => { if (next !== locale) setLocale(next); }} options={[
      { value: "pt", label: <span>PT</span>, accessibleLabel: "Português", language: "pt-BR" },
      { value: "en", label: <span>EN</span>, accessibleLabel: "English", language: "en" },
    ]} />
  );
}
