"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SPECIALTIES } from "@/lib/specialties";
import { useI18n } from "@/lib/use-i18n";

export function SpecialtyExplorer() {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIALTIES.filter((specialty) => {
      if (active !== "all" && specialty.id !== active) return false;
      if (!q) return true;
      const haystack = [
        specialty.name,
        specialty.summary,
        specialty.note ?? "",
        t(specialty.name),
        t(specialty.summary),
        specialty.note ? t(specialty.note) : "",
        ...specialty.procedures.flatMap((p) => [p.name, t(p.name)]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [active, query, t]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="field max-w-md flex-1">
          <label htmlFor="specialty-search">{t("Search specialties or procedures")}</label>
          <input
            id="specialty-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("e.g. knee replacement, IVF, cataract")}
          />
        </div>
        <p className="hint">{t("Hospital quotes are prepared after report review. Treatment guides show typical estimates only.")}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={t("Filter by specialty")}>
        <button className="chip" type="button" aria-pressed={active === "all"} onClick={() => setActive("all")}>
          {t("All specialties")}
        </button>
        {SPECIALTIES.map((specialty) => (
          <button
            key={specialty.id}
            className="chip"
            type="button"
            aria-pressed={active === specialty.id}
            onClick={() => setActive(specialty.id)}
          >
            {t(specialty.short)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5">
        {filtered.length === 0 ? (
          <p className="card p-6">{t("No matching procedures. Try another search, or request a quote and we will advise.")}</p>
        ) : (
          filtered.map((specialty) => (
            <article key={specialty.id} className="card overflow-hidden">
              <div className="flex flex-col gap-3 border-b border-line bg-sand/60 px-5 py-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="block-title">
                    <Link href={`/treatments/${specialty.id}`} className="no-underline hover:underline">
                      {t(specialty.name)}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{t(specialty.summary)}</p>
                  {specialty.note ? <p className="mt-2 text-sm leading-6 text-ink-soft">{t(specialty.note)}</p> : null}
                  <p className="mt-2">
                    <Link href={`/treatments/${specialty.id}`} className="text-sm font-semibold text-teal underline">
                      {t("Read the treatment guide")}
                    </Link>
                  </p>
                </div>
                <Link className="btn btn-primary shrink-0" href={`/quote?specialty=${specialty.id}`}>
                  {t("Request a quote")}
                </Link>
              </div>
              <ul className="px-5">
                {specialty.procedures.map((procedure) => (
                  <li key={procedure.name} className="procedure-row">
                    <div>
                      <p className="font-semibold text-teal-deep">{t(procedure.name)}</p>
                      <p className="text-sm text-ink-soft">{t("Typical stay: {stay}", { stay: t(procedure.stay) })}</p>
                    </div>
                    <Link
                      className="font-semibold text-teal underline"
                      href={`/quote?specialty=${specialty.id}&procedure=${encodeURIComponent(procedure.name)}`}
                    >
                      {t("Request a quote")}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
