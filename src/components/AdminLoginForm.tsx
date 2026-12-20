"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { HoneypotField } from "@/components/HoneypotField";

export function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          password: String(form.get("password") ?? ""),
          website: String(form.get("website") ?? ""),
        }),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "Please try again.");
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
    <form className="card mx-auto grid w-full max-w-md gap-4 p-6" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="admin-password">Admin password</label>
        <input id="admin-password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <HoneypotField id="admin-website" />
      {error ? (
        <p className="text-sm font-semibold" style={{ color: "var(--danger)" }} role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-teal" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Open quote requests"}
      </button>
    </form>
  );
}
