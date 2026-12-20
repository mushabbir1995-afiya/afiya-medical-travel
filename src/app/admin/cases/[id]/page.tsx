import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AdminStatusForm } from "@/components/AdminStatusForm";
import { isAdmin } from "@/lib/admin";
import { getQuoteById, listNotes, listQuoteFiles } from "@/lib/quotes";
import { getSpecialty } from "@/lib/specialties";

export const metadata = {
  title: "Quote request",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminCasePage({ params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin())) redirect("/admin");

  const { id } = await params;
  const quote = await getQuoteById(id);
  if (!quote) notFound();
  const notes = await listNotes(quote.id);
  const files = await listQuoteFiles(quote.id);

  return (
    <main className="wrap py-12">
      <Link href="/admin" className="text-sm font-semibold text-teal underline">
        Back to all requests
      </Link>
      <p className="mt-4 text-sm font-semibold text-copper">{quote.reference}</p>
      <h1 className="serif mt-1 text-4xl text-teal-deep">{quote.full_name}</h1>
      <p className="mt-2 text-ink-soft">{getSpecialty(quote.specialty)?.name ?? quote.specialty}</p>

      <section className="card mt-8 grid gap-4 p-6 md:grid-cols-2">
        <p><strong>Country:</strong> {quote.country}</p>
        <p><strong>Email:</strong> {quote.email}</p>
        <p><strong>Phone:</strong> {quote.phone}</p>
        <p><strong>Procedure:</strong> {quote.procedure || "To be confirmed"}</p>
        <p><strong>Timeframe:</strong> {quote.timeframe}</p>
        <p><strong>Status:</strong> {quote.status}</p>
        <p className="md:col-span-2 whitespace-pre-wrap"><strong>Medical summary:</strong> {quote.medical_summary}</p>
      </section>

      <section className="card mt-6 p-6">
        <h2 className="serif text-2xl text-teal-deep">Medical reports</h2>
        {files.length === 0 ? (
          <p className="mt-3 text-ink-soft">No report files were attached to this request.</p>
        ) : (
          <ul className="mt-4 grid gap-3">
            {files.map((file) => (
              <li key={file.id} className="rounded-2xl bg-sand/70 p-4">
                <a className="font-semibold text-teal underline" href={`/api/admin/files/${file.id}`}>
                  Open {file.original_name}
                </a>
                <p className="mt-1 text-sm text-ink-soft">
                  {file.content_type} · {Math.max(1, Math.round(file.byte_size / 1024))} KB
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card mt-6 p-6">
        <h2 className="serif text-2xl text-teal-deep">Update status</h2>
        <div className="mt-4">
          <AdminStatusForm quoteId={quote.id} status={quote.status} />
        </div>
      </section>

      <section className="card mt-6 p-6">
        <h2 className="serif text-2xl text-teal-deep">Patient notes</h2>
        {notes.length === 0 ? (
          <p className="mt-3 text-ink-soft">No follow-up notes yet.</p>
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
      </section>
    </main>
  );
}
