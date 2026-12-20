"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState, useSyncExternalStore } from "react";
import { HoneypotField } from "@/components/HoneypotField";

function subscribeToQuoteDefaults() {
  return () => undefined;
}

function readQuoteDefaults() {
  return JSON.stringify({
    fullName: sessionStorage.getItem("afiya_quote_name") ?? "",
    email: sessionStorage.getItem("afiya_quote_email") ?? "",
  });
}

function readServerQuoteDefaults() {
  return JSON.stringify({ fullName: "", email: "" });
}

export function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const defaults = JSON.parse(
    useSyncExternalStore(subscribeToQuoteDefaults, readQuoteDefaults, readServerQuoteDefaults),
  ) as { fullName: string; email: string };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      fullName: String(form.get("fullName") ?? ""),
      email: String(form.get("email") ?? ""),
      password: String(form.get("password") ?? ""),
      website: String(form.get("website") ?? ""),
    };
    try {
      const response = await fetch(mode === "signup" ? "/api/auth/signup" : "/api/auth/signin", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || "Please try again.");
        return;
      }
      router.push("/portal");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="card mx-auto grid w-full max-w-md gap-4 p-6" onSubmit={onSubmit}>
      {mode === "signup" ? (
        <div className="field">
          <label htmlFor="fullName">Full name</label>
          <input id="fullName" name="fullName" autoComplete="name" required defaultValue={defaults.fullName} key={defaults.fullName} />
        </div>
      ) : null}
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={defaults.email} key={defaults.email} />
      </div>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          required
          minLength={mode === "signup" ? 8 : 1}
        />
        {mode === "signup" ? <p className="hint">Use at least 8 characters.</p> : null}
      </div>
      <HoneypotField id={mode === "signup" ? "signup-website" : "signin-website"} />
      {error ? (
        <p className="text-sm font-semibold" style={{ color: "var(--danger)" }} role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn btn-teal" type="submit" disabled={pending}>
        {pending ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}
      </button>
      <p className="text-sm text-ink-soft">
        {mode === "signup" ? (
          <>
            Already have an account? <Link href="/sign-in" className="font-semibold text-teal underline">Sign in</Link>
          </>
        ) : (
          <>
            New patient? <Link href="/sign-up" className="font-semibold text-teal underline">Create an account</Link>
          </>
        )}
      </p>
    </form>
  );
}
