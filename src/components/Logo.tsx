"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export const LOGO_TAGLINE = "World-class treatment in Hyderabad, fully arranged";

export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0B3330" />
      <rect x="3.2" y="3.2" width="57.6" height="57.6" rx="13.2" fill="none" stroke="#C4A15A" strokeWidth="1.3" />
      <path fill="#F4F0E6" d="M16.8 51.4V20.6c0-.9.7-1.6 1.6-1.6h27.2c.9 0 1.6.7 1.6 1.6v30.8H16.8Z" />
      <path fill="#F4F0E6" d="M15.4 20.6c0-1.2.9-2.1 2.1-2.1h28.9c1.2 0 2.1.9 2.1 2.1v1.7H15.4v-1.7Z" />
      <path fill="#0B3330" d="M24.2 51.4V38.6c0-4.8 2.7-8.5 7.8-11.6 5.1 3.1 7.8 6.8 7.8 11.6v12.8H24.2Z" />
      <rect x="14.6" y="51.4" width="34.8" height="2.1" rx="0.5" fill="#C4A15A" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  const { t } = useI18n();
  const tagline = t(LOGO_TAGLINE);
  return (
    <Link
      href="/"
      className={`logo-lockup no-underline ${light ? "logo-lockup-light" : ""}`}
      aria-label={`${t("Niyyah Medical Travel home")}. ${tagline}`}
    >
      <LogoMark />
      <span className="logo-copy">
        <span className="logo-name serif">Niyyah</span>
        <span className="logo-kicker">{t("Medical Travel")}</span>
        <span className="logo-tagline">{tagline}</span>
      </span>
    </Link>
  );
}
