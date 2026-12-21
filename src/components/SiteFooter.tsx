"use client";

import Link from "next/link";
import { SITE } from "@/lib/config";
import { useI18n } from "@/lib/use-i18n";
import { Logo } from "./Logo";

export function SiteFooter({ whatsappHref }: { whatsappHref: string }) {
  const { t } = useI18n();
  return (
    <footer className="site-footer border-t border-line">
      <div className="footer-note">
        <div className="wrap py-4 text-sm leading-6 text-white">
          <p>
            <strong>{t("We are a facilitator, not a hospital.")}</strong>{" "}
            {t("Treatment is provided by the hospital or clinic.")}
          </p>
          <p className="mt-2">
            {t("Read our")}{" "}
            <Link href="/privacy" className="underline">
              {t("privacy policy")}
            </Link>
            .
          </p>
        </div>
      </div>
      <div className="wrap grid gap-8 py-10 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            {t("Niyyah Medical Travel coordinates treatment in Hyderabad for international patients: hospital matching, visa letters, interpreters, and recovery support.")}
          </p>
        </div>
        <div>
          <h2 className="serif text-lg">{t("Visit & contact")}</h2>
          <p className="mt-3 text-sm leading-6 text-white/75">
            {SITE.address}
            <br />
            {t("Hyderabad, Telangana, India")}
            <br />
            {t("Rajiv Gandhi International Airport, Hyderabad")}
            <br />
            <a href={whatsappHref} className="underline" target="_blank" rel="noopener noreferrer">
              {t("Chat on WhatsApp")}
            </a>
          </p>
        </div>
        <div>
          <h2 className="serif text-lg">{t("Patients")}</h2>
          <div className="footer-links mt-3 flex flex-col gap-2 text-sm">
            <Link href="/treatments">{t("Treatment guides")}</Link>
            <Link href="/#support">{t("Support we can arrange")}</Link>
            <Link href="/start">{t("What to send first")}</Link>
            <Link href="/quote">{t("Free treatment quote")}</Link>
            <Link href="/consult">{t("Video consultation")}</Link>
            <Link href="/teleconsult">{t("Teleconsult booking")}</Link>
            <Link href="/nri-parent-care">{t("NRI Parent Care")}</Link>
            <Link href="/health-checkups">{t("Health Checkups for Visitors")}</Link>
            <Link href="/dental-eye-care">{t("Dental & Eye Care Trips")}</Link>
            <Link href="/corporate-partnerships">{t("Corporate & Insurer Partnerships")}</Link>
            <Link href="/partner">{t("Become a partner")}</Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              {t("Chat on WhatsApp")}
            </a>
            <Link href="/privacy">{t("Privacy policy")}</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-4 text-xs leading-5 text-white/65">
          {t("Hospital quotes are issued after a clinical review of your reports. Typical stays are planning guides only. In an emergency, contact local emergency services.")}
        </p>
      </div>
    </footer>
  );
}
