"use client";

import Link from "next/link";
import type { LandingPage } from "@/lib/landing-pages";
import { SITE } from "@/lib/config";
import { useI18n } from "@/lib/use-i18n";

export function LandingPageContent({ page }: { page: LandingPage }) {
  const { t } = useI18n();
  return (
    <main className="wrap page-main">
      <p className="eyebrow">{t(page.eyebrow)}</p>
      <h1 className="serif section-title">{t(page.title)}</h1>
      <p className="section-copy max-w-3xl">{t(page.intro)}</p>
      <p className="mt-4 max-w-3xl text-sm leading-6 text-ink-soft">
        {SITE.name}, {SITE.address}.
      </p>
      <div className="mt-8 grid gap-5">
        {page.sections.map((section) => (
          <section key={section.title} className="card p-6">
            <h2 className="block-title">{t(section.title)}</h2>
            <p className="mt-3 leading-7 text-ink-soft">{t(section.text)}</p>
            {section.title === "Support around the parent’s stay" ? (
              <p className="mt-3">
                <Link href="/#support" className="font-semibold text-teal underline">
                  {t("See the support we can arrange")}
                </Link>
              </p>
            ) : null}
          </section>
        ))}
      </div>
      <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
        {page.links.map((link, index) => (
          <Link key={link.href} className={index === 0 ? "btn btn-primary" : "btn btn-outline"} href={link.href}>
            {t(link.label)}
          </Link>
        ))}
      </div>
    </main>
  );
}
