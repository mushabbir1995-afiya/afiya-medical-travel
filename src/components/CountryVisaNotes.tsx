"use client";

import { useI18n } from "@/lib/use-i18n";

const E_VISA_PORTAL = "https://indianvisaonline.gov.in";

export function CountryVisaNotes() {
  const { t } = useI18n();
  return (
    <section className="card p-6">
      <p className="eyebrow">{t("Medical visa")}</p>
      <h2 className="block-title">{t("The Indian mission issues the visa")}</h2>
      <p className="mt-3 leading-7 text-ink-soft">
        {t("After a hospital accepts your case, Niyyah Medical Travel can help arrange the hospital invitation letter for your medical visa. You apply to the Indian embassy or consulate for your country. An attendant visa can be requested for a companion when the hospital letter supports it.")}
      </p>
      <p className="mt-3 leading-7 text-ink-soft">
        {t("India's official e-Visa portal:")}{" "}
        <a className="font-semibold text-teal underline" href={E_VISA_PORTAL} target="_blank" rel="noopener noreferrer">
          indianvisaonline.gov.in
        </a>
        .
      </p>
      <p className="mt-3 leading-7 text-ink-soft">
        {t("Check current rules with the Indian embassy or consulate that serves your country.")}
      </p>
    </section>
  );
}
