import { QuoteForm } from "@/components/QuoteForm";
import { StartGuide } from "@/components/StartGuide";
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
    <main className="wrap page-main">
      <p className="eyebrow">Free treatment quote</p>
      <h1 className="serif section-title">Tell us about the care you need</h1>
      <p className="section-copy">
        A coordinator reviews every request. You will receive a tracking reference as soon as the form is saved.
        You can add a written summary and, if you wish, attach PDF or image medical reports.
        Do not attach passport scans.
        {specialty ? ` Specialty pre-selected: ${getSpecialty(specialty)?.name}.` : ""}
      </p>
      <div className="mt-8">
        <StartGuide />
      </div>
      <div className="mt-8">
        <QuoteForm
          defaultSpecialty={specialty}
          defaultProcedure={procedure}
          defaultName={user?.fullName}
          defaultEmail={user?.email}
          signedIn={Boolean(user)}
        />
      </div>
    </main>
  );
}
