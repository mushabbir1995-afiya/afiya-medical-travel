import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 no-underline" aria-label="Afiya Medical Travel home">
      <span
        className="grid h-10 w-10 place-items-center rounded-2xl"
        style={{ background: light ? "rgba(255,255,255,0.12)" : "#0f5c56" }}
        aria-hidden="true"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M12 3c3.4 3.2 6 5.2 6 9.2A6 6 0 1 1 6 12.2C6 8.2 8.6 6.2 12 3z" fill="#f3eee4" />
          <path d="M12 9v6M9 12h6" stroke="#b86a3d" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className={`brand-name block text-[1.05rem] font-semibold ${light ? "text-white" : "text-teal-deep"}`}>
          Afiya Medical Travel
        </span>
        <span className={`block text-xs ${light ? "text-white/75" : "text-ink-soft"}`}>
          Hyderabad · India
        </span>
      </span>
    </Link>
  );
}
