import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { NoteForm } from "@/components/NoteForm";
import { getSessionUser } from "@/lib/auth";
import { getQuoteForUser, listNotes } from "@/lib/quotes";
import { getSpecialty } from "@/lib/specialties";

export const metadata = { title: "Case details" };

function statusClass(status: string) {
  if (status === "Estimate Ready") return "status status-ready";
  if (status === "Under Medical Review") return "status status-review";
  return "status";
}

export default async function CasePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await getSessionUser();
  if (!user) redirect("/sign-in");

  const { id } = await params;
  const quote = await getQuoteForUser(id, user.id);
  if (!quote) notFound();
  const notes = await listNotes(quote.id);

  return (
    <main className="wrap py-12">
      <Link href="/portal" className="text-sm font-semibold text-teal underline">
        Back to portal
      </Link>
      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="text-sm font-semibold text-copper">{quote.reference}</p>
          <h1 className="serif mt-1 text-4xl text-teal-deep">
            {getSpecialty(quote.specialty)?.name ?? quote.specialty}
          </h1>
        </div>
        <span className={statusClass(quote.status)}>{quote.status}</span>
      </div>

      <section className="card mt-8 grid gap-4 p-6 md:grid-cols-2">
        <p><strong>Patient:</strong> {quote.full_name}</p>
        <p><strong>Country:</strong> {quote.country}</p>
        <p><strong>Email:</strong> {quote.email}</p>
        <p><strong>Phone:</strong> {quote.phone}</p>
        <p><strong>Procedure:</strong> {quote.procedure || "To be confirmed"}</p>
        <p><strong>Timeframe:</strong> {quote.timeframe}</p>
        <p className="md:col-span-2"><strong>Medical summary:</strong> {quote.medical_summary}</p>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">Follow-up notes</h2>
          {notes.length === 0 ? (
            <p className="mt-3 text-ink-soft">No notes yet. Add visa dates, companion details, or medical updates.</p>
          ) : (
            <ul className="mt-4 grid gap-3">
              {notes.map((note) => (
                <li key={note.id} className="rounded-2xl bg-sand/70 p-4">
                  <p className="whitespace-pre-wrap leading-6">{note.body}</p>
                  <p className="mt-2 text-xs text-ink-soft">
                    {new Date(note.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card p-6">
          <NoteForm quoteId={quote.id} />
        </div>
      </section>
    </main>
  );
}
