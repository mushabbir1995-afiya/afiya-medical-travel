import Link from "next/link";
import { SPECIALTIES } from "@/lib/specialties";

export const metadata = {
  title: "Treatment guides",
  description:
    "Guides to cancer, heart, orthopedic, GI, neurosurgery, eye, transplant, fertility, and dental care coordinated in Hyderabad.",
};

export default function TreatmentsIndexPage() {
  return (
    <main className="wrap page-main">
      <p className="eyebrow">Treatment guides</p>
      <h1 className="serif section-title">Care pathways in Hyderabad</h1>
      <p className="section-copy max-w-3xl">
        Listed in the order international patients most often ask about for care in Hyderabad. Read what each
        specialty covers, the usual timeline, and what to send before you travel.
        Each guide includes typical Hyderabad NRI and international-patient cost estimates. Those figures are
        not a quote or a guarantee. The hospital figure is confirmed after report review.
        {" "}
        <Link href="/start?view=general" className="font-semibold text-teal underline">
          See what to send first
        </Link>
        .
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {SPECIALTIES.map((specialty) => (
          <article key={specialty.id} className="card flex h-full flex-col p-6">
            <h2 className="block-title">{specialty.name}</h2>
            <p className="mt-2 leading-7 text-ink-soft">{specialty.summary}</p>
            <div className="mt-auto flex flex-col gap-3 pt-5 sm:flex-row">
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
