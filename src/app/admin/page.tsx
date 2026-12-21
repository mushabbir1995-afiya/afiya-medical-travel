import Link from "next/link";
import { AdminLoginForm } from "@/components/AdminLoginForm";
import { AdminSignOut } from "@/components/AdminSignOut";
import { AdminStatusForm } from "@/components/AdminStatusForm";
import { isAdmin, prepareLocalAdminPassword } from "@/lib/admin";
import { listConsultRequests } from "@/lib/consults";
import { listPartnerInquiries } from "@/lib/partners";
import { listAllQuotes } from "@/lib/quotes";
import { getSpecialty } from "@/lib/specialties";

export const metadata = {
  title: "Quote requests",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function statusClass(status: string) {
  if (status === "Estimate Ready") return "status status-ready";
  if (status === "Under Medical Review") return "status status-review";
  return "status";
}

export default async function AdminPage() {
  if (!(await isAdmin())) {
    await prepareLocalAdminPassword();
    return (
      <main className="wrap py-12">
        <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Admin</p>
        <h1 className="serif mt-2 text-4xl text-teal-deep">Quote requests</h1>
        <p className="mt-3 max-w-2xl text-ink-soft">
          This page is for the site owner. Enter the admin password to see every quote request and update its status.
        </p>
        <div className="mt-8">
          <AdminLoginForm />
        </div>
      </main>
    );
  }

  const quotes = await listAllQuotes();
  const partners = await listPartnerInquiries();
  const consults = await listConsultRequests();

  return (
    <main className="wrap py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Admin</p>
          <h1 className="serif mt-2 text-4xl text-teal-deep">All quote requests</h1>
          <p className="mt-3 text-ink-soft">{quotes.length} request{quotes.length === 1 ? "" : "s"} on file.</p>
        </div>
        <AdminSignOut />
      </div>

      {quotes.length === 0 ? (
        <p className="card mt-8 p-6 text-ink-soft">No quote requests yet.</p>
      ) : (
        <ul className="mt-8 grid gap-4">
          {quotes.map((quote) => (
            <li key={quote.id} className="card grid gap-4 p-5">
              <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm font-semibold text-copper">{quote.reference}</p>
                  <h2 className="serif text-2xl text-teal-deep">{quote.full_name}</h2>
                  <p className="mt-1 text-sm text-ink-soft">
                    {getSpecialty(quote.specialty)?.name ?? quote.specialty}
                    {quote.procedure ? ` · ${quote.procedure}` : ""}
                    {` · ${quote.country}`}
                  </p>
                  <p className="mt-1 text-sm text-ink-soft">
                    {quote.email} · {quote.phone} · {quote.timeframe}
                  </p>
                </div>
                <span className={statusClass(quote.status)}>{quote.status}</span>
              </div>
              <p className="whitespace-pre-wrap text-sm leading-6 text-ink-soft">{quote.medical_summary}</p>
              <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <AdminStatusForm quoteId={quote.id} status={quote.status} />
                <Link href={`/admin/cases/${quote.id}`} className="text-sm font-semibold text-teal underline">
                  Open request
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}

      <section className="mt-12">
        <h2 className="serif text-3xl text-teal-deep">Consultation requests</h2>
        <p className="mt-2 text-ink-soft">{consults.length} consultation request{consults.length === 1 ? "" : "s"} on file.</p>
        {consults.length === 0 ? (
          <p className="card mt-6 p-6 text-ink-soft">No consultation requests yet.</p>
        ) : (
          <ul className="mt-6 grid gap-4">
            {consults.map((item) => (
              <li key={item.id} className="card p-5">
                <p className="text-sm font-semibold text-copper">{item.reference}</p>
                <h3 className="serif text-2xl text-teal-deep">{item.full_name}</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {item.request_type} · {getSpecialty(item.specialty)?.name ?? item.specialty} · {item.country}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {item.email} · {item.phone}
                  {item.language ? ` · ${item.language}` : ""}
                </p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-ink-soft">{item.note}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-12">
        <h2 className="serif text-3xl text-teal-deep">Partner inquiries</h2>
        <p className="mt-2 text-ink-soft">{partners.length} partner inquir{partners.length === 1 ? "y" : "ies"} on file.</p>
        {partners.length === 0 ? (
          <p className="card mt-6 p-6 text-ink-soft">No partner inquiries yet.</p>
        ) : (
          <ul className="mt-6 grid gap-4">
            {partners.map((item) => (
              <li key={item.id} className="card p-5">
                <p className="text-sm font-semibold text-copper">{item.reference}</p>
                <h3 className="serif text-2xl text-teal-deep">{item.full_name}</h3>
                <p className="mt-1 text-sm text-ink-soft">
                  {item.applicant_type || "Organisation"} · {item.organisation} · {item.country}
                </p>
                <p className="mt-1 text-sm text-ink-soft">
                  {item.email} · {item.phone}
                </p>
                <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-ink-soft">{item.message}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
