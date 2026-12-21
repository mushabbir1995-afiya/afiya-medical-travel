"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export function PartnerReceivedContent({ reference }: { reference: string | null }) {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <div className="card mx-auto max-w-xl p-8 text-center">
        <p className="eyebrow">{t("Partner inquiry received")}</p>
        <h1 className="serif mt-3 text-4xl text-teal-deep">{t("Thank you. Your partner inquiry is with our team.")}</h1>
        {reference ? (
          <p className="mt-5 text-lg">
            {t("Tracking reference:")} <strong>{reference}</strong>
          </p>
        ) : (
          <p className="mt-5">{t("Your partner inquiry was saved. We will reply using the details you provided.")}</p>
        )}
        <div className="mt-8">
          <Link className="btn btn-primary" href="/">
            {t("Return home")}
          </Link>
        </div>
      </div>
    </main>
  );
}
