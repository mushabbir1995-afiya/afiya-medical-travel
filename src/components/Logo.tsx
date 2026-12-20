import Link from "next/link";

export const LOGO_TAGLINE = "World-class treatment in Hyderabad, fully arranged";

function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#0f5c56" />
      <rect x="3.25" y="3.25" width="57.5" height="57.5" rx="15.5" fill="none" stroke="#c4a15a" strokeWidth="1.5" />
      <path
        d="M19 43.5V32.2C19 23.4 24.6 17.5 32 17.5C39.4 17.5 45 23.4 45 32.2V43.5"
        fill="none"
        stroke="#f3eee4"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path d="M32 26.5v11.5M26.2 32.2h11.6" stroke="#e0a57a" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M17 48.5h30" stroke="#c4a15a" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="32" cy="48.5" r="1.7" fill="#c4a15a" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo-lockup no-underline ${light ? "logo-lockup-light" : ""}`}
      aria-label={`Afiya Medical Travel home. ${LOGO_TAGLINE}`}
    >
      <LogoMark />
      <span className="logo-copy">
        <span className="logo-name serif">Afiya</span>
        <span className="logo-kicker">Medical Travel</span>
        <span className="logo-tagline">{LOGO_TAGLINE}</span>
      </span>
    </Link>
  );
}
