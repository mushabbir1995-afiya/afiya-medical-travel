"use client";

import Link from "next/link";
import { useI18n } from "@/lib/use-i18n";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <main className="wrap py-20 text-center">
      <h1 className="serif text-4xl text-teal-deep">{t("Page not found")}</h1>
      <p className="mt-3 text-ink-soft">{t("That case or page is not available.")}</p>
      <Link className="btn btn-primary mt-6" href="/">{t("Return home")}</Link>
    </main>
  );
}
