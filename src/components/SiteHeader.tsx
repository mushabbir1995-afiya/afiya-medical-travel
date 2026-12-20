"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { whatsappInquiry } from "@/lib/config";
import { PATIENT_LANGUAGES } from "@/lib/languages";
import { setPatientLanguage, usePatientLanguage } from "@/lib/use-patient-language";
import { SPECIALTIES } from "@/lib/specialties";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";

const NAV = [
  { href: "/#hyderabad", label: "Why Hyderabad" },
  { href: "/#specialties", label: "Specialties" },
  { href: "/#journey", label: "How it works" },
  { href: "/#countries", label: "Countries" },
  { href: "/#faq", label: "FAQ" },
];

function withLanguage(href: string, language: string) {
  try {
    const url = new URL(href);
    const text = url.searchParams.get("text") ?? whatsappInquiry();
    const lines = text.split("\n").filter((line) => !line.startsWith("Preferred language:"));
    if (language) {
      const insertAt = Math.min(2, lines.length);
      lines.splice(insertAt, 0, `Preferred language: ${language}`);
    }
    url.searchParams.set("text", lines.join("\n"));
    return url.toString();
  } catch {
    return href;
  }
}

function syncWhatsAppLinks(language: string) {
  document.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"]').forEach((anchor) => {
    anchor.href = withLanguage(anchor.href, language);
  });
}

export function SiteHeader({ whatsappHref: initialWhatsappHref }: { whatsappHref: string }) {
  const [open, setOpen] = useState(false);
  const [treatmentsOpen, setTreatmentsOpen] = useState(false);
  const language = usePatientLanguage();
  const wa = language ? withLanguage(initialWhatsappHref, language) : initialWhatsappHref;

  useEffect(() => {
    syncWhatsAppLinks(language);
  }, [language, open]);

  function chooseLanguage(next: string) {
    setPatientLanguage(next);
  }

  return (
    <header className="site-header">
      <div className="wrap flex items-center justify-between gap-4 py-2.5">
        <Logo />
        <nav className="desktop-nav items-center gap-5" aria-label="Primary">
          {NAV.slice(0, 2).map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
          <div
            className="nav-dropdown"
            onMouseEnter={() => setTreatmentsOpen(true)}
            onMouseLeave={() => setTreatmentsOpen(false)}
          >
            <button
              className="nav-dropdown-toggle"
              type="button"
              aria-expanded={treatmentsOpen}
              aria-controls="treatment-menu"
              onClick={() => setTreatmentsOpen((value) => !value)}
            >
              Treatments
            </button>
            {treatmentsOpen ? (
              <div id="treatment-menu" className="nav-dropdown-menu">
                <Link href="/treatments" onClick={() => setTreatmentsOpen(false)}>
                  All treatment guides
                </Link>
                {SPECIALTIES.map((specialty) => (
                  <Link
                    key={specialty.id}
                    href={`/treatments/${specialty.id}`}
                    onClick={() => setTreatmentsOpen(false)}
                  >
                    {specialty.short}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
          {NAV.slice(2).map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="desktop-actions items-center gap-2">
          <label className="header-language">
            <span className="sr-only">Preferred language</span>
            <select
              aria-label="Preferred language"
              value={language}
              onChange={(event) => chooseLanguage(event.target.value)}
            >
              <option value="">Language</option>
              {PATIENT_LANGUAGES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp
          </a>
          <Link className="btn btn-primary" href="/quote">
            Get a free quote
          </Link>
        </div>
        <div className="mobile-header-actions">
          <a
            className="btn btn-whatsapp header-wa"
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Niyyah Medical Travel on WhatsApp"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
          <button
            className="btn btn-outline menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-nav" className="mobile-nav wrap flex flex-col gap-1 pb-4">
          <label className="header-language header-language-mobile">
            <span>Preferred language</span>
            <select
              aria-label="Preferred language"
              value={language}
              onChange={(event) => chooseLanguage(event.target.value)}
            >
              <option value="">Choose a language</option>
              {PATIENT_LANGUAGES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          {NAV.slice(0, 2).map((item) => (
            <Link key={item.href} href={item.href} className="mobile-nav-link font-semibold no-underline" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <p className="mobile-nav-label">Treatments</p>
          <Link href="/treatments" className="mobile-nav-link font-semibold no-underline" onClick={() => setOpen(false)}>
            All treatment guides
          </Link>
          {SPECIALTIES.map((specialty) => (
            <Link
              key={specialty.id}
              href={`/treatments/${specialty.id}`}
              className="mobile-nav-link mobile-nav-sub no-underline"
              onClick={() => setOpen(false)}
            >
              {specialty.name}
            </Link>
          ))}
          {NAV.slice(2).map((item) => (
            <Link key={item.href} href={item.href} className="mobile-nav-link font-semibold no-underline" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            WhatsApp
          </a>
          <Link className="btn btn-primary" href="/quote">
            Get a free quote
          </Link>
        </div>
      ) : null}
    </header>
  );
}
