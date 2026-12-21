"use client";

import { useI18n } from "@/lib/use-i18n";

export function SkipLink() {
  const { t } = useI18n();
  return (
    <a className="skip-link" href="#main">
      {t("Skip to content")}
    </a>
  );
}
