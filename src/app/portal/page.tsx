import Link from "next/link";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/SignOutButton";
import { getSessionUser } from "@/lib/auth";
import { listQuotesForUser } from "@/lib/quotes";
import { getSpecialty } from "@/lib/specialties";

export const metadata = { title: "Patient portal" };

function statusClass(status: string) {
  if (status === "Estimate Ready") return "status status-ready";
  if (status === "Under Medical Review") return "status status-review";
  return "status";
}

export default async function PortalPage() {
  const user = await getSessionUser();
  if (!user) redirect("/sign-in");

  const quotes = await listQuotesForUser(user.id);

  return (
    <main className="wrap py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Patient portal</p>
          <h1 className="serif mt-2 text-4xl text-teal-deep">Welcome, {user.fullName}</h1>
          <p className="mt-2 text-ink-soft">{user.email}</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link className="btn btn-primary" href="/portal/new">New treatment inquiry</Link>
          <SignOutButton />
        </div>
      </div>

      <section className="mt-10">
        <h2 className="serif text-2xl text-teal-deep">Your quote requests</h2>
        {quotes.length === 0 ? (
          <div className="card mt-4 p-6">
            <p>You have no saved requests yet.</p>
            <Link className="btn btn-teal mt-4" href="/portal/new">Submit a treatment inquiry</Link>
          </div>
        ) : (
          <ul className="mt-4 grid gap-4">
            {quotes.map((quote) => (
              <li key={quote.id} className="card p-5">
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-copper">{quote.reference}</p>
                    <h3 className="mt-1 text-xl font-semibold text-teal-deep">
                      {getSpecialty(quote.specialty)?.name ?? quote.specialty}
                    </h3>
                    <p className="mt-1 text-sm text-ink-soft">
                      {quote.procedure || "Procedure to be confirmed"} · {quote.timeframe}
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-3 md:items-end">
                    <span className={statusClass(quote.status)}>{quote.status}</span>
                    <Link className="font-semibold text-teal underline" href={`/portal/cases/${quote.id}`}>
                      View case
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
