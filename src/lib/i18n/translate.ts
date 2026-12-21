import { COUNTRY_ISO, type Locale } from "@/lib/i18n/locale";
import { PHRASES } from "@/lib/i18n/phrases";

export function translate(locale: Locale, key: string, vars?: Record<string, string>): string {
  const table = locale === "en" ? undefined : PHRASES[locale];
  let text = table?.[key] ?? key;
  if (vars) {
    text = text.replace(/\{(\w+)\}/g, (_, name: string) => vars[name] ?? "");
  }
  return text;
}

export function translateCountry(locale: Locale, name: string, t: (key: string) => string): string {
  if (name === "Indian diaspora" || name === "Other") return t(name);
  const iso = COUNTRY_ISO[name];
  if (!iso || locale === "en") return name;
  try {
    return new Intl.DisplayNames([locale], { type: "region" }).of(iso) ?? name;
  } catch {
    return name;
  }
}
