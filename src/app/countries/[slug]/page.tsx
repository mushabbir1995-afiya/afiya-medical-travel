import { notFound } from "next/navigation";
import { CountryPageContent } from "@/components/CountryPageContent";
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
  return <CountryPageContent country={country} wa={whatsappHref()} />;
}
