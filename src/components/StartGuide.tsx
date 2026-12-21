"use client";

import Link from "next/link";
import {
  COMPANION_NOTE,
  FIRST_MESSAGE_ITEMS,
  FIRST_REPLY_POINTS,
  PASSPORT_WARNING,
} from "@/lib/start-guide";
import { useI18n } from "@/lib/use-i18n";

export function StartGuide({
  showActions = false,
  detailsTitle = "What to send first",
}: {
  showActions?: boolean;
  detailsTitle?: string;
}) {
  const { t } = useI18n();
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <article className="card p-5">
        <h2 className="block-title">{t(detailsTitle)}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {FIRST_MESSAGE_ITEMS.map((item) => (
            <li key={item}>{t(item)}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-6 text-ink-soft">{t(PASSPORT_WARNING)}</p>
      </article>
      <article className="card p-5">
        <h2 className="block-title">{t("Companion travel")}</h2>
        <p className="mt-4 leading-7 text-ink-soft">{t(COMPANION_NOTE)}</p>
      </article>
      <article className="card p-5">
        <h2 className="block-title">{t("What the first reply covers")}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {FIRST_REPLY_POINTS.map((item) => (
            <li key={item}>{t(item)}</li>
          ))}
        </ul>
        {showActions ? (
          <div className="mt-5 flex flex-col gap-3">
            <Link className="btn btn-primary" href="/quote">
              {t("Get a free quote")}
            </Link>
          </div>
        ) : null}
      </article>
    </div>
  );
}
