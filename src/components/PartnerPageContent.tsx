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
        {t("Hospitals, clinics, organisations, and agents in each country can send a short inquiry. We reply using the details you provide.")}
      </p>
      <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
        {t("Choose the country you work in. An agent can apply for that country.")}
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
