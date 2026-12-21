"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import { HoneypotField } from "@/components/HoneypotField";
import { LANGUAGE_NATIVE_LABEL } from "@/lib/i18n/locale";
import { PATIENT_LANGUAGES } from "@/lib/languages";
import { setPatientLanguage, usePatientLanguage } from "@/lib/use-patient-language";
import { useI18n } from "@/lib/use-i18n";
import { REPORT_ACCEPT, REPORT_MAX_BYTES, REPORT_MAX_FILES } from "@/lib/report-limits";
import { COUNTRIES, SPECIALTIES, TIMEFRAMES, getSpecialty } from "@/lib/specialties";

type Props = {
  defaultSpecialty?: string;
  defaultProcedure?: string;
  defaultName?: string;
  defaultEmail?: string;
  defaultPhone?: string;
  defaultCountry?: string;
  signedIn?: boolean;
  successPath?: "public" | "portal";
};

export function QuoteForm({
  defaultSpecialty = "",
  defaultProcedure = "",
  defaultName = "",
  defaultEmail = "",
  defaultPhone = "",
  defaultCountry = "",
  signedIn = false,
  successPath = "public",
}: Props) {
  const router = useRouter();
  const { t, countryName } = useI18n();
  const [specialty, setSpecialty] = useState(defaultSpecialty);
  const language = usePatientLanguage();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const procedures = useMemo(() => getSpecialty(specialty)?.procedures ?? [], [specialty]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);
    const form = new FormData(event.currentTarget);
    const reports = form.getAll("reports").filter((item): item is File => item instanceof File && item.size > 0);
    if (reports.length > REPORT_MAX_FILES) {
      setError(t("Please attach no more than {count} report files.", { count: String(REPORT_MAX_FILES) }));
      setPending(false);
      return;
    }
    if (reports.reduce((sum, file) => sum + file.size, 0) > REPORT_MAX_BYTES) {
      setError(t("Please keep the attached reports to 4 MB in total."));
      setPending(false);
      return;
    }
    if (reports.some((file) => /passport|passeport/i.test(file.name))) {
      setError(t("Please do not attach passport scans. Send medical reports only."));
      setPending(false);
      return;
    }

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        body: form,
      });
      const data = (await response.json()) as { error?: string; reference?: string; id?: string };
      if (!response.ok) {
        setError(data.error ? t(data.error) : t("We could not save your request. Please try again."));
        return;
      }
      sessionStorage.setItem("afiya_quote_name", String(form.get("fullName") ?? ""));
      sessionStorage.setItem("afiya_quote_email", String(form.get("email") ?? ""));
      if (successPath === "portal" && data.id) {
        router.push(`/portal/cases/${data.id}`);
        router.refresh();
        return;
      }
      router.push(`/quote/received?ref=${encodeURIComponent(data.reference || "")}`);
    } catch {
      setError(t("Network error. Please try again or message us on WhatsApp."));
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="card grid gap-4 p-5 md:grid-cols-2 md:p-7" onSubmit={onSubmit} noValidate>
      <p className="form-group md:col-span-2">{t("Your details")}</p>
      <div className="field">
        <label htmlFor="fullName">{t("Full name")}</label>
        <input id="fullName" name="fullName" autoComplete="name" required defaultValue={defaultName} />
      </div>
      <div className="field">
        <label htmlFor="country">{t("Country of residence")}</label>
        <select id="country" name="country" required defaultValue={defaultCountry}>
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
        <input id="email" name="email" type="email" autoComplete="email" required defaultValue={defaultEmail} />
      </div>
      <div className="field">
        <label htmlFor="phone">{t("WhatsApp / phone number")}</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" required defaultValue={defaultPhone} placeholder="+971 50 000 0000" />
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
      <p className="form-group md:col-span-2">{t("Care request")}</p>
      <div className="field">
        <label htmlFor="specialty">{t("Specialty")}</label>
        <select
          id="specialty"
          name="specialty"
          required
          value={specialty}
          onChange={(e) => setSpecialty(e.target.value)}
        >
          <option value="" disabled>
            {t("Select specialty")}
          </option>
          {SPECIALTIES.map((item) => (
            <option key={item.id} value={item.id}>
              {t(item.name)}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="procedure">{t("Procedure, if known")}</label>
        <input
          id="procedure"
          name="procedure"
          list="procedure-options"
          defaultValue={defaultProcedure}
          placeholder={t("e.g. Total knee replacement")}
        />
        <datalist id="procedure-options">
          {procedures.map((item) => (
            <option key={item.name} value={item.name}>
              {t(item.name)}
            </option>
          ))}
        </datalist>
      </div>
      <div className="field md:col-span-2">
        <label htmlFor="timeframe">{t("Preferred travel timeframe")}</label>
        <select id="timeframe" name="timeframe" required defaultValue="">
          <option value="" disabled>
            {t("Select timeframe")}
          </option>
          {TIMEFRAMES.map((item) => (
            <option key={item} value={item}>
              {t(item)}
            </option>
          ))}
        </select>
      </div>
      <div className="field md:col-span-2">
        <label htmlFor="medicalSummary">{t("Medical summary / notes")}</label>
        <textarea
          id="medicalSummary"
          name="medicalSummary"
          required
          placeholder={t("Country, treatment or diagnosis, whether reports are ready, travel timeframe, and companion yes or no. Do not include passport numbers.")}
        />
        <p className="hint">
          {t("Please do not include passport numbers.")}{" "}
          {t("See our")} <Link href="/privacy" className="font-semibold text-teal underline">{t("privacy policy")}</Link>.
        </p>
      </div>
      <p className="form-group md:col-span-2">{t("Reports")}</p>
      <div className="field md:col-span-2">
        <label htmlFor="reports">{t("Medical reports, optional")}</label>
        <input
          id="reports"
          name="reports"
          type="file"
          accept={REPORT_ACCEPT}
          multiple
        />
        <p className="hint">
          {t("Attach PDF, JPG, PNG, or WebP reports. You can add up to {count} files, and all files together must be 4 MB or smaller. Other file types are rejected. Reports are stored privately and only the site owner can open them. Do not attach passport scans.", { count: String(REPORT_MAX_FILES) })}
        </p>
      </div>
      <HoneypotField />
      {error ? (
        <p className="md:col-span-2 text-sm font-semibold" style={{ color: "var(--danger)" }} role="alert">
          {error}
        </p>
      ) : null}
      <div className="md:col-span-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="hint">
          {signedIn
            ? t("This request will be saved to your patient account.")
            : t("You will receive a tracking reference. Message us on WhatsApp with that reference to follow the case.")}
        </p>
        <button className="btn btn-primary" type="submit" disabled={pending}>
          {pending ? t("Sending…") : t("Submit free quote request")}
        </button>
      </div>
    </form>
  );
}
