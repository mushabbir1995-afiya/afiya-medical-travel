import Link from "next/link";

export const LOGO_TAGLINE = "World-class treatment in Hyderabad, fully arranged";

export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0B3330" />
      <rect x="3.2" y="3.2" width="57.6" height="57.6" rx="13.2" fill="none" stroke="#C4A15A" strokeWidth="1.3" />
      <rect x="13.2" y="50.6" width="37.6" height="2.15" rx="0.55" fill="#C4A15A" />
      <path
        fill="#F4F0E6"
        fillRule="evenodd"
        d="M16.4 50.6V30.4C16.4 21.2 22.4 14.6 32 9.8c9.6 4.8 15.6 11.4 15.6 20.6v20.2H16.4ZM24.4 50.6V32.2c0-6.6 3.2-10.8 7.6-13.8 4.4 3 7.6 7.2 7.6 13.8v18.4H24.4Z"
      />
      <path
        fill="none"
        stroke="#C4A15A"
        strokeWidth="1.05"
        strokeLinejoin="round"
        d="M24.4 50.6V32.2c0-6.6 3.2-10.8 7.6-13.8 4.4 3 7.6 7.2 7.6 13.8v18.4"
      />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`logo-lockup no-underline ${light ? "logo-lockup-light" : ""}`}
      aria-label={`Niyyah Medical Travel home. ${LOGO_TAGLINE}`}
    >
      <LogoMark />
      <span className="logo-copy">
        <span className="logo-name serif">Niyyah</span>
        <span className="logo-kicker">Medical Travel</span>
        <span className="logo-tagline">{LOGO_TAGLINE}</span>
      </span>
    </Link>
  );
}
