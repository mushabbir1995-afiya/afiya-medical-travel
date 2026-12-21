"use client";

import Link from "next/link";
import { ConsultForm } from "@/components/ConsultForm";
import { SITE } from "@/lib/config";
import { useI18n } from "@/lib/use-i18n";

export function ConsultPageContent({
  bookingUrl,
  paymentUrl,
}: {
  bookingUrl: string;
  paymentUrl: string;
}) {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <p className="eyebrow">{t("Video consultation")}</p>
      <h1 className="serif section-title">{t("Request a video consultation or a second opinion")}</h1>
      <p className="section-copy max-w-3xl">
        {t("Send a request for a paid video consultation or a second opinion with a specialist. A coordinator replies with the next step, including the fee, after review.")}
      </p>
      <p className="mt-4 max-w-3xl leading-7 text-ink-soft">
        {t("This page saves your request. It does not take payment. Calendar booking, the video link, and payment are confirmed after the team reviews the request.")}
      </p>
      {bookingUrl || paymentUrl ? (
        <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
          {bookingUrl ? (
            <a className="font-semibold text-teal underline" href={bookingUrl} target="_blank" rel="noopener noreferrer">
              {t("Open the booking calendar")}
            </a>
          ) : null}
          {bookingUrl && paymentUrl ? " · " : null}
          {paymentUrl ? (
            <a className="font-semibold text-teal underline" href={paymentUrl} target="_blank" rel="noopener noreferrer">
              {t("Open the payment page")}
            </a>
          ) : null}
        </p>
      ) : null}
      <p className="mt-4 max-w-3xl text-sm leading-6 text-ink-soft">
        {SITE.name}, {SITE.address}.
      </p>
      <p className="mt-4">
        <Link href="/teleconsult" className="font-semibold text-teal underline">
          {t("Open the teleconsult booking page")}
        </Link>
      </p>
      <div className="mt-8">
        <ConsultForm />
      </div>
    </main>
  );
}
