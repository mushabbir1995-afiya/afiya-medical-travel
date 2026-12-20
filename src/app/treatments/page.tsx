import Link from "next/link";
import { SPECIALTIES } from "@/lib/specialties";

export const metadata = {
  title: "Treatment guides",
  description:
    "Guides to cardiac, orthopedic, cancer, GI, IVF, dental, eye, transplant, and neurosurgery care coordinated in Hyderabad.",
};

export default function TreatmentsIndexPage() {
  return (
    <main className="wrap py-12">
      <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Treatment guides</p>
      <h1 className="serif mt-2 text-4xl text-teal-deep">Care pathways in Hyderabad</h1>
      <p className="mt-4 max-w-3xl leading-7 text-ink-soft">
        Read what each specialty covers, the usual timeline, and what to send before you travel.
        Afiya Medical Travel is a facilitator, not a hospital. Hospital charges are confirmed after
        report review. This site does not publish price lists.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {SPECIALTIES.map((specialty) => (
          <article key={specialty.id} className="card p-6">
            <h2 className="serif text-2xl text-teal-deep">{specialty.name}</h2>
            <p className="mt-2 leading-7 text-ink-soft">{specialty.summary}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link className="btn btn-outline" href={`/treatments/${specialty.id}`}>
                Read the guide
              </Link>
              <Link className="btn btn-primary" href={`/quote?specialty=${specialty.id}`}>
                Get a free quote
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
