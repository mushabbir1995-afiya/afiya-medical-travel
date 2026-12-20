import Link from "next/link";

export const LOGO_TAGLINE = "World-class treatment in Hyderabad, fully arranged";

export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="16" fill="#0B3330" />
      <rect x="3.1" y="3.1" width="57.8" height="57.8" rx="13.4" fill="none" stroke="#C4A15A" strokeWidth="1.2" />
      <rect x="10.5" y="48.2" width="43" height="2" rx="1" fill="#C4A15A" />
      <path fill="#F4F0E6" d="M24.8 48.2V31.6c0-.6.35-1.15.9-1.4L32 27.4l6.3 2.8c.55.25.9.8.9 1.4v16.6H24.8Z" />
      <path fill="#0B3330" d="M28.1 48.2V37.2c0-2.7 1.75-4.6 3.9-4.6s3.9 1.9 3.9 4.6v11H28.1Z" />
      <g fill="#F4F0E6">
        <rect x="12.4" y="23.6" width="3.7" height="24.6" rx="0.5" />
        <rect x="11.5" y="29.3" width="5.5" height="1.35" rx="0.4" />
        <path d="M12.15 23.8c0-2.45 1.25-4.05 2.1-4.05s2.1 1.6 2.1 4.05h-4.2Z" />
        <rect x="13.9" y="16.9" width="0.8" height="2.7" rx="0.35" />
        <rect x="19.7" y="21.5" width="3.7" height="26.7" rx="0.5" />
        <rect x="18.8" y="27.5" width="5.5" height="1.35" rx="0.4" />
        <path d="M19.45 21.7c0-2.45 1.25-4.05 2.1-4.05s2.1 1.6 2.1 4.05h-4.2Z" />
        <rect x="21.2" y="14.8" width="0.8" height="2.7" rx="0.35" />
        <rect x="40.6" y="21.5" width="3.7" height="26.7" rx="0.5" />
        <rect x="39.7" y="27.5" width="5.5" height="1.35" rx="0.4" />
        <path d="M40.35 21.7c0-2.45 1.25-4.05 2.1-4.05s2.1 1.6 2.1 4.05h-4.2Z" />
        <rect x="42.1" y="14.8" width="0.8" height="2.7" rx="0.35" />
        <rect x="47.9" y="23.6" width="3.7" height="24.6" rx="0.5" />
        <rect x="47" y="29.3" width="5.5" height="1.35" rx="0.4" />
        <path d="M47.65 23.8c0-2.45 1.25-4.05 2.1-4.05s2.1 1.6 2.1 4.05h-4.2Z" />
        <rect x="49.4" y="16.9" width="0.8" height="2.7" rx="0.35" />
      </g>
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
