import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { StartPageContent } from "@/components/StartPageContent";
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

  return <StartPageContent wa={whatsappHref()} />;
}
