import Link from "next/link";
import { notFound } from "next/navigation";
import { CountrySwitch } from "@/components/CountrySwitch";
import { CountryVisaNotes } from "@/components/CountryVisaNotes";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/config";
import { COUNTRY_PAGES, getCountryPage } from "@/lib/country-pages";

export function generateStaticParams() {
  return COUNTRY_PAGES.map((country) => ({ slug: country.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = getCountryPage(slug);
  return {
    title: country ? `Patients from ${country.name}` : "Country page",
    description: country
      ? `Travel notes for patients from ${country.name} seeking treatment in Hyderabad. The Indian mission issues the medical visa.`
      : "Country page",
  };
}

export default async function CountryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const country = getCountryPage(slug);
  if (!country) notFound();
  const wa = whatsappHref();

  return (
    <main className="wrap page-main">
      <p className="eyebrow">Patients from {country.name}</p>
      <h1 className="serif section-title">{country.greeting}</h1>
      <p className="section-copy max-w-3xl">
        Afiya Medical Travel is a facilitator, not a hospital. This page is for patients travelling from{" "}
        {country.name} to Hyderabad. There is no Afiya office or local desk in {country.name}.
      </p>

      <div className="mt-8">
        <CountrySwitch currentSlug={country.slug} />
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <section className="card p-6">
          <h2 className="block-title">Language</h2>
          <p className="mt-3 leading-7 text-ink-soft">{country.languageNote}</p>
        </section>

        <section className="card p-6">
          <h2 className="block-title">Travel notes</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            <li>Treatment is arranged in Hyderabad. Arrival is at Rajiv Gandhi International Airport, and airport pickup can be arranged.</li>
            <li>One companion can be planned with the stay and pickup.</li>
            <li>A written hospital quote comes after report review.</li>
            <li>
              For the first message, see{" "}
              <Link href="/start?view=general" className="font-semibold text-teal underline">
                what to send first
              </Link>
              . Do not send passport numbers in that first message.
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-5">
        <CountryVisaNotes />
      </div>

      <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
        <Link className="btn btn-primary" href="/quote">
          Get a free quote
        </Link>
        <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          WhatsApp a coordinator
        </a>
      </div>
      <p className="mt-6">
        <Link href="/start?view=general" className="font-semibold text-teal underline">
          Open the general start page
        </Link>
      </p>
    </main>
  );
}
