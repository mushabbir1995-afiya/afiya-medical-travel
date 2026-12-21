"use client";

import Link from "next/link";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SPECIALTIES } from "@/lib/specialties";
import {
  ARRANGED_SUPPORT,
  formatUsdEstimate,
  specialtyEstimateRange,
  type TreatmentGuide,
} from "@/lib/treatments";
import type { Specialty } from "@/lib/specialties";
import { useI18n } from "@/lib/use-i18n";

export function TreatmentGuideContent({
  guide,
  wa,
}: {
  guide: TreatmentGuide & { specialty: Specialty };
  wa: string;
}) {
  const { t } = useI18n();
  const quoteHref = `/quote?specialty=${guide.specialty.id}`;
  const estimateRange = specialtyEstimateRange(guide.estimates);

  return (
    <main className="wrap page-main">
      <p className="eyebrow">
        <Link href="/treatments" className="no-underline hover:underline">
          {t("Treatment guides")}
        </Link>
      </p>
      <h1 className="serif mt-2 max-w-3xl text-4xl leading-tight text-teal-deep md:text-5xl">{t(guide.specialty.name)}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-soft">{t(guide.specialty.summary)}</p>
      {guide.specialty.note ? (
        <p className="mt-3 max-w-3xl leading-7 text-ink-soft">{t(guide.specialty.note)}</p>
      ) : null}
      <div className="hero-actions mt-6 flex flex-col gap-3 sm:flex-row">
        <Link className="btn btn-primary" href={quoteHref}>
          {t("Get a free quote")}
        </Link>
        <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          {t("WhatsApp a coordinator")}
        </a>
      </div>

      <section className="card mt-10 p-6">
        <h2 className="block-title">{t("What this specialty covers")}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {guide.covers.map((item) => (
            <li key={item}>{t(item)}</li>
          ))}
        </ul>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">{t("Common procedures and typical stay")}</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          {t("These stays are planning guides only. The hospital confirms the actual stay after reviewing your reports.")}
        </p>
        <ul className="mt-4">
          {guide.specialty.procedures.map((procedure) => (
            <li key={procedure.name} className="procedure-row">
              <div>
                <p className="font-semibold text-teal-deep">{t(procedure.name)}</p>
                <p className="text-sm text-ink-soft">{t("Typical stay: {stay}", { stay: t(procedure.stay) })}</p>
              </div>
              <Link
                className="font-semibold text-teal underline"
                href={`/quote?specialty=${guide.specialty.id}&procedure=${encodeURIComponent(procedure.name)}`}
              >
                {t("Request a quote")}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">{t("Typical treatment timeline")}</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {guide.timeline.map((step, index) => (
            <li key={step.title} className="journey-step">
              <p className="journey-index">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="card-title mt-1">{t(step.title)}</h3>
              <p className="mt-2 leading-7 text-ink-soft">{t(step.text)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-5 grid gap-5 md:grid-cols-2">
        <article className="card p-6">
          <h2 className="block-title">{t("Records to send")}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            {guide.records.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
        </article>
        <article className="card p-6">
          <h2 className="block-title">{t("Useful for international patients")}</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            {guide.useful.map((item) => (
              <li key={item}>{t(item)}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">{t("How Hyderabad care stands out")}</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          {t("These points cover hospital care in Hyderabad and the travel support arranged around it.")}
        </p>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {guide.hyderabad.map((item) => (
            <li key={item}>{t(item)}</li>
          ))}
        </ul>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">{t("Typical cost range")}</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          {guide.estimates.length > 0
            ? t("These figures are typical Hyderabad NRI and international-patient estimates for planning. The hospital figure is confirmed after report review. Request a quote or message us on WhatsApp.")
            : t("The authorised centre confirms evaluation charges after reviewing your reports. Request a quote or message us on WhatsApp.")}
        </p>
        {estimateRange ? (
          <p className="mt-4 text-lg font-semibold text-teal-deep">
            {t("NRI / international estimate for the procedures on this page: {range}", { range: estimateRange })}
          </p>
        ) : null}
        {guide.estimateNote ? (
          <p className="mt-3 leading-7 text-ink-soft">{t(guide.estimateNote)}</p>
        ) : null}
        {guide.estimates.length > 0 ? (
          <ul className="mt-5 grid gap-3">
            {guide.estimates.map((estimate) => (
              <li key={estimate.procedure} className="estimate-row">
                <p className="font-semibold text-teal-deep">{t(estimate.procedure)}</p>
                <p className="text-sm text-ink-soft">
                  {t("NRI / international estimate: {range}", { range: formatUsdEstimate(estimate.min, estimate.max) })}
                  {estimate.unit ? ` ${t(estimate.unit)}` : ""}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">{t("Arranged on request")}</h2>
        <p className="mt-3 leading-7 text-ink-soft">{t(ARRANGED_SUPPORT)}</p>
        <p className="mt-3">
          <Link href="/#support" className="font-semibold text-teal underline">
            {t("See the support we can arrange")}
          </Link>
        </p>
      </section>

      <p className="mt-8">
        <Link href="/start?view=general" className="font-semibold text-teal underline">
          {t("See what to send first")}
        </Link>
      </p>

      <section className="hero cta-panel mt-8 px-6 py-10 md:px-10">
        <h2 className="serif text-3xl md:text-4xl">{t("Ready for a written quote?")}</h2>
        <p className="mt-3 max-w-2xl text-white/85">
          {t("Send a short summary for {specialty}. We will reply with next steps and a written hospital quote after review.", {
            specialty: t(guide.specialty.name),
          })}
        </p>
        <div className="hero-actions mt-6 flex flex-col gap-3 sm:flex-row">
          <Link className="btn btn-primary" href={quoteHref}>
            {t("Get a free quote")}
          </Link>
          <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            {t("WhatsApp a coordinator")}
          </a>
        </div>
      </section>

      <nav className="mt-10" aria-label={t("Other treatment guides")}>
        <h2 className="serif text-2xl text-teal-deep">{t("Other treatment guides")}</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {SPECIALTIES.filter((item) => item.id !== guide.specialty.id).map((item) => (
            <li key={item.id}>
              <Link className="country-chip no-underline" href={`/treatments/${item.id}`}>
                {t(item.short)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
