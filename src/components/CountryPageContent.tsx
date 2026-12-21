"use client";

import Link from "next/link";
import { CountryFlightNotes } from "@/components/CountryFlightNotes";
import { CountrySwitch } from "@/components/CountrySwitch";
import { CountryVisaNotes } from "@/components/CountryVisaNotes";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { CountryPage } from "@/lib/country-pages";
import { useI18n } from "@/lib/use-i18n";

export function CountryPageContent({ country, wa }: { country: CountryPage; wa: string }) {
  const { t, countryName } = useI18n();
  const name = countryName(country.name);

  return (
    <main className="wrap page-main">
      <p className="eyebrow">{t("Patients from {country}", { country: name })}</p>
      <h1 className="serif section-title">{t(country.greeting)}</h1>
      <p className="section-copy max-w-3xl">
        {t("Niyyah Medical Travel coordinates treatment in Hyderabad for patients travelling from {country}.", { country: name })}
      </p>

      <div className="mt-8">
        <CountrySwitch currentSlug={country.slug} />
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <section className="card p-6">
          <h2 className="block-title">{t("Language")}</h2>
          <p className="mt-3 leading-7 text-ink-soft">{t(country.languageNote)}</p>
        </section>

        <section className="card p-6">
          <h2 className="block-title">{t("Travel notes")}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            <li>{t("Treatment is arranged in Hyderabad. Arrival is at Rajiv Gandhi International Airport, and airport pickup can be arranged.")}</li>
            <li>{t("One companion can be planned with the stay and pickup.")}</li>
            <li>{t("A written hospital quote comes after report review.")}</li>
            <li>
              {t("For the first message, see")}{" "}
              <Link href="/start?view=general" className="font-semibold text-teal underline">
                {t("what to send first")}
              </Link>
              . {t("Do not send passport numbers in that first message.")}
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-5">
        <CountryFlightNotes country={country} />
      </div>

      <div className="mt-5">
        <CountryVisaNotes country={country} />
      </div>

      <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
        <Link className="btn btn-primary" href="/quote">
          {t("Get a free quote")}
        </Link>
        <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          {t("WhatsApp a coordinator")}
        </a>
      </div>
      <p className="mt-6">
        <Link href="/start?view=general" className="font-semibold text-teal underline">
          {t("Open the general start page")}
        </Link>
      </p>
    </main>
  );
}
