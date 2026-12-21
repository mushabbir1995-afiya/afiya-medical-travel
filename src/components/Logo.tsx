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
        <rect x="18.6" y="27.6" width="26.8" height="24" />
        <rect x="15.2" y="21.2" width="7" height="30.4" rx="0.7" />
        <rect x="41.8" y="21.2" width="7" height="30.4" rx="0.7" />
        <path d="M15.2 21.2c0-3.05 1.45-5.05 3.5-5.05s3.5 2 3.5 5.05Z" />
        <path d="M41.8 21.2c0-3.05 1.45-5.05 3.5-5.05s3.5 2 3.5 5.05Z" />
        <rect x="18.05" y="12.55" width="1.3" height="3.7" rx="0.45" />
        <rect x="44.65" y="12.55" width="1.3" height="3.7" rx="0.45" />
        <circle cx="18.7" cy="11.85" r="0.95" />
        <circle cx="45.3" cy="11.85" r="0.95" />
        <path fill="#0B3330" d="M25.5 51.6V39.5c0-4.3 2.25-7.55 6.5-10.2 4.25 2.65 6.5 5.9 6.5 10.2v12.1Z" />
      </g>
      <rect x="14.2" y="51.6" width="35.6" height="2.05" rx="0.5" fill="#C4A15A" />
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
