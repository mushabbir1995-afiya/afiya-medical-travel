"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { HoneypotField } from "@/components/HoneypotField";
import { QUOTE_STATUSES, type QuoteStatus } from "@/lib/specialties";

export function AdminStatusForm({ quoteId, status }: { quoteId: string; status: QuoteStatus }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch(`/api/admin/quotes/${quoteId}/status`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          status: String(form.get("status") ?? ""),
          website: String(form.get("website") ?? ""),
        }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "Could not update the status.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="flex flex-col gap-2 sm:flex-row sm:items-end" onSubmit={onSubmit}>
      <div className="field min-w-52">
        <label htmlFor={`status-${quoteId}`}>Status</label>
        <select id={`status-${quoteId}`} name="status" defaultValue={status}>
          {QUOTE_STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <HoneypotField id={`status-website-${quoteId}`} />
      <button className="btn btn-teal" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Update status"}
      </button>
      {error ? (
        <p className="text-sm font-semibold" style={{ color: "var(--danger)" }} role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
