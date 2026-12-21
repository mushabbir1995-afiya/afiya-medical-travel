"use client";

import { PartnerForm } from "@/components/PartnerForm";
import { SITE } from "@/lib/config";
import { useI18n } from "@/lib/use-i18n";

export function PartnerPageContent() {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <p className="eyebrow">{t("Become a partner")}</p>
      <h1 className="serif section-title">{t("Partner with Niyyah Medical Travel")}</h1>
      <p className="section-copy max-w-3xl">
        {t("Hospitals, clinics, and organisations can send a short inquiry. We reply using the details you provide.")}
      </p>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-ink-soft">
        {SITE.name}, {SITE.address}.
      </p>
      <div className="mt-8">
        <PartnerForm />
      </div>
    </main>
  );
}
