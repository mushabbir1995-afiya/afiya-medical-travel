import type { PatientLanguage } from "@/lib/languages";

export const LOCALES = ["en", "es", "de", "ar", "fr", "sw"] as const;
export type Locale = (typeof LOCALES)[number];

const LANGUAGE_LOCALE: Record<PatientLanguage, Locale> = {
  English: "en",
  Spanish: "es",
  German: "de",
  Arabic: "ar",
  French: "fr",
  Swahili: "sw",
  Other: "en",
};

export const LANGUAGE_NATIVE_LABEL: Record<PatientLanguage, string> = {
  English: "English",
  Spanish: "Español",
  German: "Deutsch",
  Arabic: "العربية",
  French: "Français",
  Swahili: "Kiswahili",
  Other: "Other",
};

export function localeForLanguage(language: string): Locale {
  if (language in LANGUAGE_LOCALE) return LANGUAGE_LOCALE[language as PatientLanguage];
  return "en";
}

export function dirForLocale(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export const COUNTRY_ISO: Record<string, string> = {
  Somalia: "SO",
  Kenya: "KE",
  Ethiopia: "ET",
  Tanzania: "TZ",
  Uganda: "UG",
  Rwanda: "RW",
  Sudan: "SD",
  "South Sudan": "SS",
  Djibouti: "DJ",
  Nigeria: "NG",
  Ghana: "GH",
  Cameroon: "CM",
  "DR Congo": "CD",
  "Côte d'Ivoire": "CI",
  Zambia: "ZM",
  Zimbabwe: "ZW",
  Malawi: "MW",
  Mozambique: "MZ",
  Mauritius: "MU",
  Seychelles: "SC",
  Iraq: "IQ",
  Yemen: "YE",
  Oman: "OM",
  "Saudi Arabia": "SA",
  UAE: "AE",
  "United Arab Emirates": "AE",
  Kuwait: "KW",
  Qatar: "QA",
  Bahrain: "BH",
  Uzbekistan: "UZ",
  Turkmenistan: "TM",
  Tajikistan: "TJ",
  Kazakhstan: "KZ",
  Kyrgyzstan: "KG",
  Bangladesh: "BD",
  Nepal: "NP",
  "Sri Lanka": "LK",
  Maldives: "MV",
  Afghanistan: "AF",
  Myanmar: "MM",
  USA: "US",
  "United States": "US",
  UK: "GB",
  "United Kingdom": "GB",
  Canada: "CA",
  Australia: "AU",
};
