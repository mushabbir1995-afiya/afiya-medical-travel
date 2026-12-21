"use client";

import { dirForLocale, localeForLanguage } from "@/lib/i18n/locale";
import { translate, translateCountry } from "@/lib/i18n/translate";
import { usePatientLanguage } from "@/lib/use-patient-language";

export function useI18n() {
  const language = usePatientLanguage();
  const locale = localeForLanguage(language);
  const dir = dirForLocale(locale);

  function t(key: string, vars?: Record<string, string>) {
    return translate(locale, key, vars);
  }

  function countryName(name: string) {
    return translateCountry(locale, name, (key) => translate(locale, key));
  }

  return { language, locale, dir, t, countryName };
}
