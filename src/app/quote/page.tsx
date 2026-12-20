import { QuoteForm } from "@/components/QuoteForm";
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
    <main className="wrap py-12">
      <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Free treatment quote</p>
      <h1 className="serif mt-2 text-4xl text-teal-deep">Tell us about the care you need</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        A coordinator reviews every request. You will receive a tracking reference as soon as the form is saved.
        This form takes a written summary only. It does not accept medical file uploads.
        {specialty ? ` Specialty pre-selected: ${getSpecialty(specialty)?.name}.` : ""}
      </p>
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
