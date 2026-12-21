"use client";

import Link from "next/link";
import { CountrySwitch } from "@/components/CountrySwitch";
import { StartGuide } from "@/components/StartGuide";
import { CountryVisaNotes } from "@/components/CountryVisaNotes";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useI18n } from "@/lib/use-i18n";

export function StartPageContent({ wa }: { wa: string }) {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <p className="eyebrow">{t("Before you write")}</p>
      <h1 className="serif section-title">{t("What to send first")}</h1>
      <p className="section-copy max-w-3xl">
        {t("A short first message is enough to start. Use WhatsApp or the quote form. If your country is listed, you can open a short page for that country. If the country is unknown, this general page is the place to start.")}
      </p>
      <div className="mt-6">
        <CountrySwitch />
      </div>
      <div className="mt-8">
        <StartGuide detailsTitle="Include these details" />
      </div>
      <section className="card mt-8 p-6">
        <h2 className="block-title">{t("Support around the trip")}</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          {t("After the first message, support around the stay can be arranged in six groups: stay and recovery, case management, arrival and travel, meals and faith, remote care and follow-up, and family visits during the stay.")}
        </p>
        <p className="mt-3">
          <Link href="/#support" className="font-semibold text-teal underline">
            {t("See the support we can arrange")}
          </Link>
        </p>
      </section>
      <div className="mt-8">
        <CountryVisaNotes />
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
    </main>
  );
}
