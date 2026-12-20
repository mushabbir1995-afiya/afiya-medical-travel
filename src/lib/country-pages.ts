export type CountryPage = {
  slug: string;
  name: string;
  iso: string[];
  greeting: string;
  languageNote: string;
};

export const COUNTRY_PAGES: CountryPage[] = [
  {
    slug: "somalia",
    name: "Somalia",
    iso: ["SO"],
    greeting: "Soo dhowow. Welcome from Somalia.",
    languageNote: "Somali and English are both useful. Interpreters can be arranged, including English and other languages, for consultations and ward rounds.",
  },
  {
    slug: "kenya",
    name: "Kenya",
    iso: ["KE"],
    greeting: "Karibu. Welcome from Kenya.",
    languageNote: "English and Swahili are widely used. Interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "ethiopia",
    name: "Ethiopia",
    iso: ["ET"],
    greeting: "Selam. Welcome from Ethiopia.",
    languageNote: "Amharic and English are both useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "tanzania",
    name: "Tanzania",
    iso: ["TZ"],
    greeting: "Karibu. Welcome from Tanzania.",
    languageNote: "Swahili and English are widely used. Interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "uganda",
    name: "Uganda",
    iso: ["UG"],
    greeting: "Welcome from Uganda.",
    languageNote: "English is widely used. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "rwanda",
    name: "Rwanda",
    iso: ["RW"],
    greeting: "Murakaza neza. Welcome from Rwanda.",
    languageNote: "Kinyarwanda, English, and French are useful. Interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "sudan",
    name: "Sudan",
    iso: ["SD"],
    greeting: "Ahlan. Welcome from Sudan.",
    languageNote: "Arabic and English are both useful. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "south-sudan",
    name: "South Sudan",
    iso: ["SS"],
    greeting: "Welcome from South Sudan.",
    languageNote: "English is widely used. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "djibouti",
    name: "Djibouti",
    iso: ["DJ"],
    greeting: "Welcome from Djibouti.",
    languageNote: "French and Arabic are both useful. Interpreters can be arranged, including French, Arabic, and English.",
  },
  {
    slug: "nigeria",
    name: "Nigeria",
    iso: ["NG"],
    greeting: "Welcome from Nigeria.",
    languageNote: "English is widely used. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "ghana",
    name: "Ghana",
    iso: ["GH"],
    greeting: "Akwaaba. Welcome from Ghana.",
    languageNote: "English is widely used. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "cameroon",
    name: "Cameroon",
    iso: ["CM"],
    greeting: "Welcome from Cameroon.",
    languageNote: "French and English are both useful. Interpreters can be arranged, including French and English.",
  },
  {
    slug: "dr-congo",
    name: "DR Congo",
    iso: ["CD"],
    greeting: "Welcome from DR Congo.",
    languageNote: "French is widely used. French interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "cote-divoire",
    name: "Côte d'Ivoire",
    iso: ["CI"],
    greeting: "Bienvenue. Welcome from Côte d'Ivoire.",
    languageNote: "French is widely used. French interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "zambia",
    name: "Zambia",
    iso: ["ZM"],
    greeting: "Welcome from Zambia.",
    languageNote: "English is widely used. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "zimbabwe",
    name: "Zimbabwe",
    iso: ["ZW"],
    greeting: "Welcome from Zimbabwe.",
    languageNote: "English is widely used. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "malawi",
    name: "Malawi",
    iso: ["MW"],
    greeting: "Welcome from Malawi.",
    languageNote: "English is widely used. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "mozambique",
    name: "Mozambique",
    iso: ["MZ"],
    greeting: "Bem-vindo. Welcome from Mozambique.",
    languageNote: "Portuguese is widely used. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "mauritius",
    name: "Mauritius",
    iso: ["MU"],
    greeting: "Welcome from Mauritius.",
    languageNote: "English and French are both useful. Interpreters can be arranged, including English and French.",
  },
  {
    slug: "seychelles",
    name: "Seychelles",
    iso: ["SC"],
    greeting: "Welcome from Seychelles.",
    languageNote: "English and French are both useful. Interpreters can be arranged, including English and French.",
  },
  {
    slug: "iraq",
    name: "Iraq",
    iso: ["IQ"],
    greeting: "Ahlan. Welcome from Iraq.",
    languageNote: "Arabic is widely used. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "yemen",
    name: "Yemen",
    iso: ["YE"],
    greeting: "Ahlan. Welcome from Yemen.",
    languageNote: "Arabic is widely used. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "oman",
    name: "Oman",
    iso: ["OM"],
    greeting: "Ahlan. Welcome from Oman.",
    languageNote: "Arabic and English are both useful. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    iso: ["SA"],
    greeting: "Ahlan. Welcome from Saudi Arabia.",
    languageNote: "Arabic and English are both useful. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    iso: ["AE"],
    greeting: "Ahlan. Welcome from the United Arab Emirates.",
    languageNote: "Arabic and English are both useful. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "kuwait",
    name: "Kuwait",
    iso: ["KW"],
    greeting: "Ahlan. Welcome from Kuwait.",
    languageNote: "Arabic and English are both useful. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "qatar",
    name: "Qatar",
    iso: ["QA"],
    greeting: "Ahlan. Welcome from Qatar.",
    languageNote: "Arabic and English are both useful. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "bahrain",
    name: "Bahrain",
    iso: ["BH"],
    greeting: "Ahlan. Welcome from Bahrain.",
    languageNote: "Arabic and English are both useful. Arabic interpreters can be arranged for consultations and ward rounds.",
  },
  {
    slug: "uzbekistan",
    name: "Uzbekistan",
    iso: ["UZ"],
    greeting: "Xush kelibsiz. Welcome from Uzbekistan.",
    languageNote: "Uzbek and Russian are useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "turkmenistan",
    name: "Turkmenistan",
    iso: ["TM"],
    greeting: "Welcome from Turkmenistan.",
    languageNote: "Turkmen and Russian are useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "tajikistan",
    name: "Tajikistan",
    iso: ["TJ"],
    greeting: "Welcome from Tajikistan.",
    languageNote: "Tajik and Russian are useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "kazakhstan",
    name: "Kazakhstan",
    iso: ["KZ"],
    greeting: "Welcome from Kazakhstan.",
    languageNote: "Kazakh and Russian are useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "kyrgyzstan",
    name: "Kyrgyzstan",
    iso: ["KG"],
    greeting: "Welcome from Kyrgyzstan.",
    languageNote: "Kyrgyz and Russian are useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "bangladesh",
    name: "Bangladesh",
    iso: ["BD"],
    greeting: "Welcome from Bangladesh.",
    languageNote: "Bengali and English are both useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "nepal",
    name: "Nepal",
    iso: ["NP"],
    greeting: "Namaste. Welcome from Nepal.",
    languageNote: "Nepali and English are both useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "sri-lanka",
    name: "Sri Lanka",
    iso: ["LK"],
    greeting: "Welcome from Sri Lanka.",
    languageNote: "Sinhala, Tamil, and English are useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "maldives",
    name: "Maldives",
    iso: ["MV"],
    greeting: "Welcome from the Maldives.",
    languageNote: "Dhivehi and English are both useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "afghanistan",
    name: "Afghanistan",
    iso: ["AF"],
    greeting: "Welcome from Afghanistan.",
    languageNote: "Dari, Pashto, and English are useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "myanmar",
    name: "Myanmar",
    iso: ["MM"],
    greeting: "Welcome from Myanmar.",
    languageNote: "Burmese and English are both useful. Interpreters can be arranged, including English and other languages.",
  },
  {
    slug: "united-states",
    name: "United States",
    iso: ["US"],
    greeting: "Welcome from the United States.",
    languageNote: "English is widely used. Interpreters can be arranged if you prefer another language.",
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    iso: ["GB"],
    greeting: "Welcome from the United Kingdom.",
    languageNote: "English is widely used. Interpreters can be arranged if you prefer another language.",
  },
  {
    slug: "canada",
    name: "Canada",
    iso: ["CA"],
    greeting: "Welcome from Canada.",
    languageNote: "English and French are both useful. Interpreters can be arranged, including English and French.",
  },
  {
    slug: "australia",
    name: "Australia",
    iso: ["AU"],
    greeting: "Welcome from Australia.",
    languageNote: "English is widely used. Interpreters can be arranged if you prefer another language.",
  },
];

const BY_SLUG = new Map(COUNTRY_PAGES.map((country) => [country.slug, country]));
const BY_ISO = new Map(COUNTRY_PAGES.flatMap((country) => country.iso.map((code) => [code, country])));
const BY_NAME = new Map(COUNTRY_PAGES.map((country) => [country.name, country]));
const ALIASES: Record<string, string> = {
  "UAE": "united-arab-emirates",
  "USA": "united-states",
  "UK": "united-kingdom",
  "United Arab Emirates": "united-arab-emirates",
  "United States": "united-states",
  "United Kingdom": "united-kingdom",
};

export function getCountryPage(slug: string): CountryPage | undefined {
  return BY_SLUG.get(slug);
}

export function countryByIso(code: string): CountryPage | undefined {
  return BY_ISO.get(code.trim().toUpperCase());
}

export function countrySlugForName(name: string): string | undefined {
  return BY_NAME.get(name)?.slug ?? ALIASES[name];
}

export function countryCodeFromHeaders(headers: Headers): string {
  const raw =
    headers.get("x-nf-country") ||
    headers.get("x-country") ||
    headers.get("cf-ipcountry") ||
    "";
  const code = raw.trim().toUpperCase();
  if (!code || code === "XX" || code === "T1") return "";
  return code;
}

