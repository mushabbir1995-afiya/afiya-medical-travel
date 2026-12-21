"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { HoneypotField } from "@/components/HoneypotField";
import { LANGUAGE_NATIVE_LABEL } from "@/lib/i18n/locale";
import { PATIENT_LANGUAGES } from "@/lib/languages";
import { COUNTRIES, SPECIALTIES } from "@/lib/specialties";
import { setPatientLanguage, usePatientLanguage } from "@/lib/use-patient-language";
import { useI18n } from "@/lib/use-i18n";

export function ConsultForm() {
  const router = useRouter();
  const { t, countryName } = useI18n();
  const language = usePatientLanguage();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/consults", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fullName: String(form.get("fullName") ?? ""),
          country: String(form.get("country") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          requestType: String(form.get("requestType") ?? ""),
          specialty: String(form.get("specialty") ?? ""),
          language: String(form.get("language") ?? ""),
          note: String(form.get("note") ?? ""),
          website: String(form.get("website") ?? ""),
        }),
      });
      const data = (await response.json()) as { error?: string; reference?: string };
      if (!response.ok) {
        setError(data.error ? t(data.error) : t("We could not save your request. Please try again."));
        return;
      }
      router.push(`/consult/received?ref=${encodeURIComponent(data.reference || "")}`);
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
      <div className="field">
        <label htmlFor="phone">{t("Phone or WhatsApp")}</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required placeholder="+971 50 000 0000" />
      </div>
      <div className="field">
        <label htmlFor="requestType">{t("Request type")}</label>
        <select id="requestType" name="requestType" required defaultValue="">
          <option value="" disabled>
            {t("Select request type")}
          </option>
          <option value="Video consultation">{t("Video consultation")}</option>
          <option value="Second opinion">{t("Second opinion")}</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="specialty">{t("Specialty")}</label>
        <select id="specialty" name="specialty" required defaultValue="">
          <option value="" disabled>
            {t("Select specialty")}
          </option>
          {SPECIALTIES.map((specialty) => (
            <option key={specialty.id} value={specialty.id}>
              {t(specialty.name)}
            </option>
          ))}
        </select>
      </div>
      <div className="field md:col-span-2">
        <label htmlFor="language">{t("Preferred language")}</label>
        <select
          id="language"
          name="language"
          value={language}
          onChange={(event) => setPatientLanguage(event.target.value)}
        >
          <option value="">{t("Select language")}</option>
          {PATIENT_LANGUAGES.map((item) => (
            <option key={item} value={item}>
              {item === "Other" ? t("Other") : LANGUAGE_NATIVE_LABEL[item]}
            </option>
          ))}
        </select>
      </div>
      <div className="field md:col-span-2">
        <label htmlFor="note">{t("Short note")}</label>
        <textarea id="note" name="note" required />
        <p className="hint">
          {t("Do not include passport numbers in a consultation request. Medical reports can be sent with a quote request.")}{" "}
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
          {pending ? t("Sending…") : t("Send consultation request")}
        </button>
      </div>
    </form>
  );
}
