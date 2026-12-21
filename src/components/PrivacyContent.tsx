"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export function PrivacyContent() {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <p className="eyebrow">{t("Privacy policy")}</p>
      <h1 className="serif section-title">{t("How Niyyah Medical Travel handles your information")}</h1>
      <p className="section-copy max-w-3xl">
        {t("Niyyah Medical Travel coordinates treatment in Hyderabad, India. This policy explains what we collect when you request a quote, create a patient account, or contact us.")}
      </p>

      <div className="mt-8 grid gap-5">
        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">{t("What we collect")}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            <li>{t("Quote details: name, country of residence, email, WhatsApp or phone number, specialty, procedure, travel timeframe, the medical summary you choose to share, and any medical reports you attach. Reports are stored privately. Only the site owner can open them from the admin page.")}</li>
            <li>{t("Partner inquiry details: name, whether you are a hospital, clinic, organisation, or agent, organisation or agency, country, email, phone or WhatsApp, and the short message you send.")}</li>
            <li>{t("Consultation request details: name, country, email, phone, request type, specialty, preferred language, and the short note you send.")}</li>
            <li>{t("Account details: name, email, and a hashed password if you create a patient portal account.")}</li>
            <li>{t("Follow-up notes you add to a saved request, such as travel dates or medical updates.")}</li>
            <li>{t("A session cookie so you can stay signed in, and a short-lived cookie that can attach a quote submitted on this device to an account created with the same email.")}</li>
          </ul>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">{t("How we use it")}</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            {t("We use this information to review your request, coordinate with partner hospitals, prepare a hospital quote, arrange invitation letters and travel support, and reply to you. When a new quote request is saved, we send an email notice to the coordination team. The site owner can review requests and update their status on a password-protected admin page. We do not sell patient information.")}{" "}
            {t("When a partner inquiry is saved, we send an email notice to the same coordination team that receives quote requests.")}{" "}
            {t("When a consultation request is saved, we send an email notice to the same coordination team that receives quote requests.")}{" "}
            {t("If the teleconsult page shows a Cal.com calendar and you book a time there, Cal.com collects the booking details under its own terms.")}
          </p>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">{t("Who we share it with")}</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            {t("We may share relevant medical and contact details with the hospital or clinic reviewing your case, and with interpreters or local support partners when that is needed to coordinate your care journey. If you message us on WhatsApp, that conversation is also handled by WhatsApp under its own terms.")}
          </p>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">{t("Medical information")}</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            {t("Please share only what is needed for an initial review. Do not send passport numbers, passport scans, or other identity documents through the public quote form. You may attach PDF or image medical reports. Those files are stored privately, not in a public folder, and only the site owner can open them. Hospital records remain with the treating hospital.")}
          </p>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">{t("Your choices")}</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            {t("You can browse the site and request a quote without creating an account. You can sign out of the patient portal at any time. To ask about access, correction, or deletion of a request, contact the coordination team through the")}{" "}
            <Link href="/quote" className="font-semibold text-teal underline">
              {t("quote form")}
            </Link>{" "}
            {t("or WhatsApp and include your tracking reference.")}
          </p>
        </section>
      </div>
    </main>
  );
}
