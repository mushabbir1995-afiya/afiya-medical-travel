"use client";

import Link from "next/link";
import { CalScheduler } from "@/components/CalScheduler";
import type { CalcomEmbed } from "@/lib/booking";
import { SITE } from "@/lib/config";
import { useI18n } from "@/lib/use-i18n";

export function TeleconsultPageContent({ embed }: { embed: CalcomEmbed | null }) {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <p className="eyebrow">{t("Teleconsult booking")}</p>
      <h1 className="serif section-title">{t("Book a video consultation or a second opinion")}</h1>
      <p className="section-copy max-w-3xl">
        {t("Use this page to request a video consultation or a second opinion with a specialist. A coordinator confirms the specialist, the fee, and the next step after review.")}
      </p>
      <p className="mt-4 max-w-3xl leading-7 text-ink-soft">
        {t("This page does not take payment. The video link is confirmed after the team reviews the request.")}
      </p>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-ink-soft">
        {SITE.name}, {SITE.address}.
      </p>
      <CalScheduler embed={embed} />
      <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
        <Link className="btn btn-primary" href="/consult">
          {t("Send a consultation request")}
        </Link>
        <Link className="btn btn-outline" href="/quote">
          {t("Get a free quote")}
        </Link>
      </div>
    </main>
  );
}
