"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export function ConsultReceivedContent({ reference }: { reference: string | null }) {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <div className="card mx-auto max-w-xl p-8 text-center">
        <p className="eyebrow">{t("Consultation request received")}</p>
        <h1 className="serif mt-3 text-4xl text-teal-deep">{t("Thank you. Your consultation request is with our team.")}</h1>
        {reference ? (
          <p className="mt-5 text-lg">
            {t("Tracking reference:")} <strong>{reference}</strong>
          </p>
        ) : (
          <p className="mt-5">{t("Your consultation request was saved. We will reply using the details you provided.")}</p>
        )}
        <p className="mt-4 leading-7 text-ink-soft">
          {t("This page saves your request. It does not take payment. Calendar booking, the video link, and payment are confirmed after the team reviews the request.")}
        </p>
        <div className="mt-8">
          <Link className="btn btn-primary" href="/">
            {t("Return home")}
          </Link>
        </div>
      </div>
    </main>
  );
}
