"use client";

import { COUNTRY_PAGES } from "@/lib/country-pages";
import { useI18n } from "@/lib/use-i18n";

export function CountrySwitch({ currentSlug = "" }: { currentSlug?: string }) {
  const { t, countryName } = useI18n();
  return (
    <div className="field max-w-md">
      <label htmlFor="country-switch">{t("Switch country")}</label>
      <select
        id="country-switch"
        value={currentSlug}
        onChange={(event) => {
          const slug = event.target.value;
          window.location.href = slug ? `/countries/${slug}` : "/start?view=general";
        }}
      >
        <option value="">{t("General start page")}</option>
        {COUNTRY_PAGES.map((country) => (
          <option key={country.slug} value={country.slug}>
            {countryName(country.name)}
          </option>
        ))}
      </select>
    </div>
  );
}
