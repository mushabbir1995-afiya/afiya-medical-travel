"use client";

import { COUNTRY_PAGES } from "@/lib/country-pages";

export function CountrySwitch({ currentSlug = "" }: { currentSlug?: string }) {
  return (
    <div className="field max-w-md">
      <label htmlFor="country-switch">Switch country</label>
      <select
        id="country-switch"
        value={currentSlug}
        onChange={(event) => {
          const slug = event.target.value;
          window.location.href = slug ? `/countries/${slug}` : "/start?view=general";
        }}
      >
        <option value="">General start page</option>
        {COUNTRY_PAGES.map((country) => (
          <option key={country.slug} value={country.slug}>
            {country.name}
          </option>
        ))}
      </select>
    </div>
  );
}
