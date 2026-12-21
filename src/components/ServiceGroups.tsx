"use client";

import Link from "next/link";
import { SERVICE_GROUPS } from "@/lib/service-groups";
import { useI18n } from "@/lib/use-i18n";

export function ServiceGroups() {
  const { t } = useI18n();
  return (
    <div className="support-grid mt-6">
      {SERVICE_GROUPS.map((group) => (
        <article key={group.id} className="card support-card p-5">
          <h3 className="block-title">{t(group.title)}</h3>
          <p className="mt-2 leading-7 text-ink-soft">{t(group.text)}</p>
          {group.href && group.linkLabel ? (
            <p className="mt-3">
              <Link href={group.href} className="font-semibold text-teal underline">
                {t(group.linkLabel)}
              </Link>
            </p>
          ) : null}
        </article>
      ))}
    </div>
  );
}
