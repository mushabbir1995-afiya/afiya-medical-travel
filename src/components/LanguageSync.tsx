"use client";

import { useEffect } from "react";
import { useI18n } from "@/lib/use-i18n";

export function LanguageSync() {
  const { locale, dir } = useI18n();

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.documentElement.removeAttribute("data-lang-pending");
  }, [locale, dir]);

  return null;
}
