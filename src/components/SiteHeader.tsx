"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV = [
  { href: "/#hyderabad", label: "Why Hyderabad" },
  { href: "/#specialties", label: "Specialties" },
  { href: "/#journey", label: "How it works" },
  { href: "/#markets", label: "Markets" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader({
  whatsappHref,
  signedIn,
}: {
  whatsappHref: string;
  signedIn: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <Logo />
        <nav className="desktop-nav items-center gap-5" aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink-soft no-underline hover:text-teal">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="desktop-actions items-center gap-2">
          <a className="btn btn-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp
          </a>
          <Link className="btn btn-outline" href={signedIn ? "/portal" : "/sign-in"}>
            {signedIn ? "Patient portal" : "Sign in"}
          </Link>
          <Link className="btn btn-primary" href="/quote">
            Get a free quote
          </Link>
        </div>
        <button
          className="btn btn-outline menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="mobile-nav wrap flex flex-col gap-3 pb-4">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="font-semibold no-underline" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a className="btn btn-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp
          </a>
          <Link className="btn btn-outline" href={signedIn ? "/portal" : "/sign-in"}>
            {signedIn ? "Patient portal" : "Sign in"}
          </Link>
          <Link className="btn btn-primary" href="/quote">
            Get a free quote
          </Link>
        </div>
      ) : null}
    </header>
  );
}
