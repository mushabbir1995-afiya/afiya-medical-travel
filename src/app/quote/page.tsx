import { QuotePageContent } from "@/components/QuotePageContent";
import { getSessionUser } from "@/lib/auth";
import { getSpecialty } from "@/lib/specialties";

export const metadata = { title: "Free treatment quote" };

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ specialty?: string; procedure?: string }>;
}) {
  const params = await searchParams;
  const user = await getSessionUser();
  const specialty = params.specialty && getSpecialty(params.specialty) ? params.specialty : "";
  const procedure = params.procedure?.slice(0, 160) ?? "";

  return (
    <QuotePageContent
      specialty={specialty}
      procedure={procedure}
      defaultName={user?.fullName}
      defaultEmail={user?.email}
      signedIn={Boolean(user)}
    />
  );
}
