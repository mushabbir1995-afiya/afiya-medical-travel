"use client";

import { QuoteForm } from "@/components/QuoteForm";
import { SITE } from "@/lib/config";
import { getSpecialty } from "@/lib/specialties";
import { useI18n } from "@/lib/use-i18n";

export function QuotePageContent({
  specialty,
  procedure,
  defaultName,
  defaultEmail,
  signedIn,
}: {
  specialty: string;
  procedure: string;
  defaultName?: string;
  defaultEmail?: string;
  signedIn: boolean;
}) {
  const { t } = useI18n();
  const specialtyName = specialty ? getSpecialty(specialty)?.name : "";

  return (
    <main className="wrap page-main">
      <p className="eyebrow">{t("Free treatment quote")}</p>
      <h1 className="serif section-title">{t("Tell us about the care you need")}</h1>
      <p className="section-copy">
        {t("A coordinator reviews every request. You will receive a tracking reference as soon as the form is saved. You can add a written summary and, if you wish, attach PDF or image medical reports. Do not attach passport scans.")}
        {specialtyName ? ` ${t("Specialty pre-selected: {specialty}.", { specialty: t(specialtyName) })}` : ""}
      </p>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-ink-soft">
        {SITE.name}, {SITE.address}.
      </p>
      <div className="mt-8">
        <QuoteForm
          defaultSpecialty={specialty}
          defaultProcedure={procedure}
          defaultName={defaultName}
          defaultEmail={defaultEmail}
          signedIn={signedIn}
        />
      </div>
    </main>
  );
}
