"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { HoneypotField } from "@/components/HoneypotField";
import { PARTNER_APPLICANT_TYPES } from "@/lib/partner-types";
import { COUNTRIES } from "@/lib/specialties";
import { useI18n } from "@/lib/use-i18n";

export function PartnerForm() {
  const router = useRouter();
  const { t, countryName } = useI18n();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/partners", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fullName: String(form.get("fullName") ?? ""),
          applicantType: String(form.get("applicantType") ?? ""),
          organisation: String(form.get("organisation") ?? ""),
          country: String(form.get("country") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          message: String(form.get("message") ?? ""),
          website: String(form.get("website") ?? ""),
        }),
      });
      const data = (await response.json()) as { error?: string; reference?: string };
      if (!response.ok) {
        setError(data.error ? t(data.error) : t("We could not save your request. Please try again."));
        return;
      }
      router.push(`/partner/received?ref=${encodeURIComponent(data.reference || "")}`);
    } catch {
      setError(t("Network error. Please try again or message us on WhatsApp."));
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="card grid gap-4 p-5 md:grid-cols-2 md:p-7" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="fullName">{t("Full name")}</label>
        <input id="fullName" name="fullName" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="applicantType">{t("Applying as")}</label>
        <select id="applicantType" name="applicantType" required defaultValue="">
          <option value="" disabled>
            {t("Select one")}
          </option>
          {PARTNER_APPLICANT_TYPES.map((type) => (
            <option key={type} value={type}>
              {t(type)}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="organisation">{t("Organisation, hospital, clinic, or agency")}</label>
        <input id="organisation" name="organisation" autoComplete="organization" required />
      </div>
      <div className="field">
        <label htmlFor="country">{t("Country")}</label>
        <select id="country" name="country" required defaultValue="">
          <option value="" disabled>
            {t("Select country")}
          </option>
          {COUNTRIES.map((country) => (
            <option key={country} value={country}>
              {countryName(country)}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="email">{t("Email")}</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field md:col-span-2">
        <label htmlFor="phone">{t("Phone or WhatsApp")}</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="+971 50 000 0000" />
      </div>
      <div className="field md:col-span-2">
        <label htmlFor="message">{t("Short message")}</label>
        <textarea id="message" name="message" required />
        <p className="hint">
          {t("If you are an agent, choose your country and name the agency or the name you work under.")}{" "}
          {t("Do not include passport numbers or medical reports in a partner inquiry.")}{" "}
          {t("See our")}{" "}
          <Link href="/privacy" className="font-semibold text-teal underline">
            {t("privacy policy")}
          </Link>
          .
        </p>
      </div>
      <HoneypotField />
      {error ? (
        <p className="md:col-span-2 text-sm font-semibold" style={{ color: "var(--danger)" }} role="alert">
          {error}
        </p>
      ) : null}
      <div className="md:col-span-2 flex justify-end">
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? t("Sending…") : t("Send partner inquiry")}
        </button>
      </div>
    </form>
  );
}
