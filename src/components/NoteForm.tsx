"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function NoteForm({ quoteId }: { quoteId: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = event.currentTarget;
    const body = String(new FormData(form).get("body") ?? "");
    try {
      const response = await fetch(`/api/portal/quotes/${quoteId}/notes`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ body }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "Could not save your note.");
        return;
      }
      form.reset();
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="grid gap-3" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="body">Add a follow-up note or question</label>
        <textarea
          id="body"
          name="body"
          required
          placeholder="Visa dates, companion details, updated reports, or a question for the care team."
        />
      </div>
      {error ? (
        <p className="text-sm font-semibold" style={{ color: "var(--danger)" }} role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-teal" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save note"}
      </button>
    </form>
  );
}
