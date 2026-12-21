"use client";

import Link from "next/link";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useI18n } from "@/lib/use-i18n";

export function QuoteReceivedContent({ reference, wa }: { reference: string | null; wa: string }) {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <div className="card mx-auto max-w-xl p-8 text-center">
        <p className="eyebrow">{t("Request received")}</p>
        <h1 className="serif mt-3 text-4xl text-teal-deep">{t("Thank you. Your case is with our team.")}</h1>
        {reference ? (
          <p className="mt-5 text-lg">
            {t("Tracking reference:")} <strong>{reference}</strong>
          </p>
        ) : (
          <p className="mt-5">{t("Your request was saved. Keep the confirmation from the form submission.")}</p>
        )}
        <p className="mt-4 leading-7 text-ink-soft">
          {t("Status starts as Received. If you attached medical reports, they were stored privately for the site owner. Do not send passport scans. Message us on WhatsApp with your tracking reference to follow the request.")}
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            {t("Message us on WhatsApp")}
          </a>
          <Link className="btn btn-outline" href="/">{t("Return home")}</Link>
        </div>
      </div>
    </main>
  );
}
