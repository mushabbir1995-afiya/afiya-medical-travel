"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export const LOGO_TAGLINE = "World-class treatment in Hyderabad, fully arranged";

export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0B3330" />
      <rect x="3.2" y="3.2" width="57.6" height="57.6" rx="13.2" fill="none" stroke="#C4A15A" strokeWidth="1.3" />
      <g fill="#F4F0E6">
        <rect x="8.2" y="18.2" width="6.4" height="33.6" rx="1.1" />
        <rect x="18.2" y="22.4" width="5.6" height="29.4" rx="1" />
        <rect x="40.2" y="22.4" width="5.6" height="29.4" rx="1" />
        <rect x="49.4" y="18.2" width="6.4" height="33.6" rx="1.1" />
        <path d="M8.2 18.2c0-3.5 1.4-5.8 3.2-5.8s3.2 2.3 3.2 5.8Z" />
        <path d="M18.2 22.4c0-2.9 1.2-4.8 2.8-4.8s2.8 1.9 2.8 4.8Z" />
        <path d="M40.2 22.4c0-2.9 1.2-4.8 2.8-4.8s2.8 1.9 2.8 4.8Z" />
        <path d="M49.4 18.2c0-3.5 1.4-5.8 3.2-5.8s3.2 2.3 3.2 5.8Z" />
        <rect x="23.4" y="28.6" width="17.2" height="23.2" />
        <path fill="#0B3330" d="M27.1 51.8V40.4c0-3.5 1.9-6.4 4.9-8.6 3 2.2 4.9 5.1 4.9 8.6v11.4Z" />
      </g>
      <rect x="7.4" y="51.8" width="49.2" height="2" rx="0.5" fill="#C4A15A" />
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
