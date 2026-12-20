import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappHref, whatsappInquiry } from "@/lib/config";
import { SPECIALTIES } from "@/lib/specialties";
import {
  ARRANGED_SUPPORT,
  formatUsdEstimate,
  getTreatmentGuide,
  specialtyEstimateRange,
  TREATMENT_GUIDES,
} from "@/lib/treatments";

export function generateStaticParams() {
  return TREATMENT_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getTreatmentGuide(slug);
  if (!guide) return { title: "Treatment guide" };
  return {
    title: guide.specialty.name,
    description: `${guide.specialty.summary} Afiya Medical Travel is a facilitator, not a hospital.`,
  };
}

export default async function TreatmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getTreatmentGuide(slug);
  if (!guide) notFound();

  const quoteHref = `/quote?specialty=${guide.specialty.id}`;
  const estimateRange = specialtyEstimateRange(guide.estimates);
  const wa = whatsappHref(whatsappInquiry({ specialty: guide.specialty.name }));

  return (
    <main className="wrap page-main">
      <p className="eyebrow">
        <Link href="/treatments" className="no-underline hover:underline">
          Treatment guides
        </Link>
      </p>
      <h1 className="serif mt-2 max-w-3xl text-4xl leading-tight text-teal-deep md:text-5xl">{guide.specialty.name}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-8 text-ink-soft">{guide.specialty.summary}</p>
      {guide.specialty.note ? (
        <p className="mt-3 max-w-3xl leading-7 text-ink-soft">{guide.specialty.note}</p>
      ) : null}
      <p className="mt-3 max-w-3xl leading-7 text-ink-soft">
        Afiya Medical Travel is a facilitator, not a hospital. The treating hospital or clinic decides
        diagnosis, treatment, and hospital charges.
      </p>
      <div className="hero-actions mt-6 flex flex-col gap-3 sm:flex-row">
        <Link className="btn btn-primary" href={quoteHref}>
          Get a free quote
        </Link>
        <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          WhatsApp a coordinator
        </a>
      </div>

      <section className="card mt-10 p-6">
        <h2 className="block-title">What this specialty covers</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {guide.covers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">Common procedures and typical stay</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          These stays are planning guides only. The hospital confirms the actual stay after reviewing your reports.
        </p>
        <ul className="mt-4">
          {guide.specialty.procedures.map((procedure) => (
            <li key={procedure.name} className="procedure-row">
              <div>
                <p className="font-semibold text-teal-deep">{procedure.name}</p>
                <p className="text-sm text-ink-soft">Typical stay: {procedure.stay}</p>
              </div>
              <Link
                className="font-semibold text-teal underline"
                href={`/quote?specialty=${guide.specialty.id}&procedure=${encodeURIComponent(procedure.name)}`}
              >
                Request a quote
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">Typical treatment timeline</h2>
        <ol className="mt-5 grid gap-4 md:grid-cols-2">
          {guide.timeline.map((step, index) => (
            <li key={step.title} className="journey-step">
              <p className="journey-index">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="card-title mt-1">{step.title}</h3>
              <p className="mt-2 leading-7 text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-5 grid gap-5 md:grid-cols-2">
        <article className="card p-6">
          <h2 className="block-title">Records to send</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            {guide.records.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="card p-6">
          <h2 className="block-title">Useful for international patients</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            {guide.useful.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">How Hyderabad care stands out</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {guide.hyderabad.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">How Afiya stands out</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          We coordinate specialist hospital care in Hyderabad, review reports before you travel, get the
          hospital&apos;s invitation letter for your medical visa, and arrange airport pickup and interpreters.
          Stay and practical support can be arranged on request. Coordination is written, and you can reach
          a coordinator on WhatsApp.
        </p>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">Typical cost range</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          {guide.estimates.length > 0
            ? "These figures are typical Hyderabad NRI and international-patient estimates for planning. They are not a quote and not a guarantee. NRI and international hospital charges can differ from local rates. The hospital figure is confirmed after report review. Request a quote or message us on WhatsApp."
            : "This page does not show a package estimate. The hospital figure is confirmed after report review. Request a quote or message us on WhatsApp."}
        </p>
        {estimateRange ? (
          <p className="mt-4 text-lg font-semibold text-teal-deep">
            NRI / international estimate for the procedures on this page: {estimateRange}
          </p>
        ) : null}
        {guide.estimateNote ? (
          <p className="mt-3 leading-7 text-ink-soft">{guide.estimateNote}</p>
        ) : null}
        {guide.estimates.length > 0 ? (
          <ul className="mt-5 grid gap-3">
            {guide.estimates.map((estimate) => (
              <li key={estimate.procedure} className="estimate-row">
                <p className="font-semibold text-teal-deep">{estimate.procedure}</p>
                <p className="text-sm text-ink-soft">
                  NRI / international estimate: {formatUsdEstimate(estimate.min, estimate.max)}
                  {estimate.unit ? ` ${estimate.unit}` : ""}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </section>

      <section className="card mt-5 p-6">
        <h2 className="block-title">Arranged on request</h2>
        <p className="mt-3 leading-7 text-ink-soft">{ARRANGED_SUPPORT}</p>
      </section>

      <p className="mt-8">
        <Link href="/start?view=general" className="font-semibold text-teal underline">
          See what to send first
        </Link>
      </p>

      <section className="hero cta-panel mt-8 px-6 py-10 md:px-10">
        <h2 className="serif text-3xl md:text-4xl">Ready for a written quote?</h2>
        <p className="mt-3 max-w-2xl text-white/85">
          Send a short summary for {guide.specialty.name}. We will reply with next steps and a written
          hospital quote after review.
        </p>
        <div className="hero-actions mt-6 flex flex-col gap-3 sm:flex-row">
          <Link className="btn btn-primary" href={quoteHref}>
            Get a free quote
          </Link>
          <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp a coordinator
          </a>
        </div>
      </section>

      <nav className="mt-10" aria-label="Other treatment guides">
        <h2 className="serif text-2xl text-teal-deep">Other treatment guides</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {SPECIALTIES.filter((item) => item.id !== guide.specialty.id).map((item) => (
            <li key={item.id}>
              <Link className="country-chip no-underline" href={`/treatments/${item.id}`}>
                {item.short}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
