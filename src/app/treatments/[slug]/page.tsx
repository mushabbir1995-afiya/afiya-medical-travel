import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/config";
import { SPECIALTIES } from "@/lib/specialties";
import { getTreatmentGuide, TREATMENT_GUIDES } from "@/lib/treatments";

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
  const wa = whatsappHref(
    `Hello Afiya Medical Travel, I would like a free treatment quote for ${guide.specialty.name} in Hyderabad.`,
  );

  return (
    <main className="wrap py-12">
      <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">
        <Link href="/treatments" className="no-underline hover:underline">
          Treatment guides
        </Link>
      </p>
      <h1 className="serif mt-2 max-w-3xl text-4xl text-teal-deep md:text-5xl">{guide.specialty.name}</h1>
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
        <h2 className="serif text-3xl text-teal-deep">What this specialty covers</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {guide.covers.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="serif text-3xl text-teal-deep">Common procedures and typical stay</h2>
        <p className="mt-3 leading-7 text-ink-soft">
          These stays are planning guides only. The hospital confirms the actual stay after reviewing your reports.
        </p>
        <ul className="mt-5 grid gap-3">
          {guide.specialty.procedures.map((procedure) => (
            <li key={procedure.name} className="rounded-2xl border border-line bg-white px-4 py-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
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
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="serif text-3xl text-teal-deep">Typical treatment timeline</h2>
        <ol className="mt-5 grid gap-4">
          {guide.timeline.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-line bg-white px-4 py-4">
              <p className="text-sm font-bold text-copper">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-semibold text-teal-deep">{step.title}</h3>
              <p className="mt-2 leading-7 text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-5 grid gap-5 md:grid-cols-2">
        <article className="card p-6">
          <h2 className="serif text-3xl text-teal-deep">Records to send</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            {guide.records.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article className="card p-6">
          <h2 className="serif text-3xl text-teal-deep">Useful for international patients</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            {guide.useful.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card mt-5 p-6">
        <h2 className="serif text-3xl text-teal-deep">How Hyderabad care stands out</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {guide.hyderabad.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="hero mt-8 rounded-[28px] px-6 py-10 md:px-10">
        <h2 className="serif text-3xl md:text-4xl">Ready for a written quote?</h2>
        <p className="mt-3 max-w-2xl text-white/85">
          Send a short summary for {guide.specialty.name}. We will reply with next steps and a written
          hospital quote after review. This site does not publish price lists.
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
