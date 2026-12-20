"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { SPECIALTIES } from "@/lib/specialties";

export function SpecialtyExplorer() {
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
        ...specialty.procedures.map((p) => p.name),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [active, query]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="field max-w-md flex-1">
          <label htmlFor="specialty-search">Search specialties or procedures</label>
          <input
            id="specialty-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. knee replacement, IVF, cataract"
          />
        </div>
        <p className="hint">Hospital quotes are prepared after report review. Treatment guides show typical estimates only.</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by specialty">
        <button className="chip" type="button" aria-pressed={active === "all"} onClick={() => setActive("all")}>
          All specialties
        </button>
        {SPECIALTIES.map((specialty) => (
          <button
            key={specialty.id}
            className="chip"
            type="button"
            aria-pressed={active === specialty.id}
            onClick={() => setActive(specialty.id)}
          >
            {specialty.short}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5">
        {filtered.length === 0 ? (
          <p className="card p-6">No matching procedures. Try another search, or request a quote and we will advise.</p>
        ) : (
          filtered.map((specialty) => (
            <article key={specialty.id} className="card overflow-hidden">
              <div className="flex flex-col gap-3 border-b border-line bg-sand/60 px-5 py-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="serif text-2xl text-teal-deep">
                    <Link href={`/treatments/${specialty.id}`} className="no-underline hover:underline">
                      {specialty.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft">{specialty.summary}</p>
                  {specialty.note ? <p className="mt-2 text-sm leading-6 text-ink-soft">{specialty.note}</p> : null}
                  <p className="mt-2">
                    <Link href={`/treatments/${specialty.id}`} className="text-sm font-semibold text-teal underline">
                      Read the treatment guide
                    </Link>
                  </p>
                </div>
                <Link className="btn btn-primary shrink-0" href={`/quote?specialty=${specialty.id}`}>
                  Request a quote
                </Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left text-sm">
                  <thead className="text-ink-soft">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Common procedure</th>
                      <th className="px-5 py-3 font-semibold">Typical stay</th>
                      <th className="px-5 py-3 font-semibold"> </th>
                    </tr>
                  </thead>
                  <tbody>
                    {specialty.procedures.map((procedure) => (
                      <tr key={procedure.name} className="border-t border-line">
                        <td className="px-5 py-3 font-medium">{procedure.name}</td>
                        <td className="px-5 py-3">{procedure.stay}</td>
                        <td className="px-5 py-3">
                          <Link
                            className="font-semibold text-teal underline"
                            href={`/quote?specialty=${specialty.id}&procedure=${encodeURIComponent(procedure.name)}`}
                          >
                            Request a quote
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
