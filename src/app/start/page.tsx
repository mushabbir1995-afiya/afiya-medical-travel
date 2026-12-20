import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { CountrySwitch } from "@/components/CountrySwitch";
import { StartGuide } from "@/components/StartGuide";
import { CountryVisaNotes } from "@/components/CountryVisaNotes";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/config";
import { countryByIso, countryCodeFromHeaders } from "@/lib/country-pages";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "What to send first",
  description:
    "What to include in a first message to Niyyah Medical Travel, how companion travel is planned, and how the first reply works.",
};

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const params = await searchParams;
  if (params.view !== "general") {
    const detected = countryByIso(countryCodeFromHeaders(await headers()));
    if (detected) redirect(`/countries/${detected.slug}`);
  }

  const wa = whatsappHref();

  return (
    <main className="wrap page-main">
      <p className="eyebrow">Before you write</p>
      <h1 className="serif section-title">What to send first</h1>
      <p className="section-copy max-w-3xl">
        A short first message is enough to start. Use WhatsApp or the quote form.
        If your country is listed, you can open a short page for that country. If the country is unknown,
        this general page is the place to start.
      </p>
      <div className="mt-6">
        <CountrySwitch />
      </div>
      <div className="mt-8">
        <StartGuide detailsTitle="Include these details" />
      </div>
      <div className="mt-8">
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
    </main>
  );
}
