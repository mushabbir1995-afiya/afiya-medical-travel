"use client";

import { useEffect, useRef } from "react";
import type { CalcomEmbed } from "@/lib/booking";
import { useI18n } from "@/lib/use-i18n";

type CalQueue = {
  (...args: unknown[]): void;
  loaded?: boolean;
  ns: Record<string, CalQueue>;
  q: unknown[];
};

declare global {
  interface Window {
    Cal?: CalQueue;
  }
}

function loadCalEmbed(scriptSrc: string) {
  const existing = window.Cal;
  if (existing?.loaded) return;
  const queue: CalQueue = Object.assign(
    function (...args: unknown[]) {
      const cal = window.Cal;
      if (!cal) return;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const script = document.createElement("script");
        script.src = scriptSrc;
        document.head.appendChild(script);
        cal.loaded = true;
      }
      if (args[0] === "init") {
        const api = Object.assign(function (...inner: unknown[]) {
          api.q.push(inner);
        }, { q: [] as unknown[] }) as CalQueue;
        const namespace = args[1];
        if (typeof namespace === "string") {
          cal.ns[namespace] = cal.ns[namespace] || api;
          cal.ns[namespace].q.push(args);
        }
        cal.q.push(args);
        return;
      }
      cal.q.push(args);
    },
    { ns: {}, q: [] as unknown[] },
  );
  window.Cal = existing || queue;
}

export function CalScheduler({ embed }: { embed: CalcomEmbed | null }) {
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!embed || !containerRef.current) return;
    loadCalEmbed(embed.scriptSrc);
    const namespace = "teleconsult";
    window.Cal?.("init", namespace, { origin: embed.origin });
    window.Cal?.ns[namespace]?.("inline", {
      elementOrSelector: containerRef.current,
      calLink: embed.calLink,
      config: { layout: "month_view" },
    });
  }, [embed]);

  return (
    <section className="card cal-embed mt-8 p-4 md:p-5" aria-label={t("Cal.com scheduler")}>
      <h2 className="block-title">{t("Book a time")}</h2>
      {embed ? (
        <>
          <div ref={containerRef} className="cal-embed-inline mt-4" />
          <p className="mt-3 text-sm leading-6">
            <a className="font-semibold text-teal underline" href={embed.href} target="_blank" rel="noopener noreferrer">
              {t("Open the scheduling calendar")}
            </a>
          </p>
        </>
      ) : (
        <div className="cal-embed-empty mt-4">
          <p className="leading-7 text-ink-soft">
            {t("The scheduling calendar will appear here after the Cal.com link is added. Until then, send a consultation request and a coordinator will reply with the next step.")}
          </p>
        </div>
      )}
    </section>
  );
}
