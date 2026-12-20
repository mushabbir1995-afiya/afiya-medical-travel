import Link from "next/link";
import {
  COMPANION_NOTE,
  FIRST_MESSAGE_ITEMS,
  FIRST_REPLY_POINTS,
  PASSPORT_WARNING,
} from "@/lib/start-guide";

export function StartGuide({
  showActions = false,
  detailsTitle = "What to send first",
}: {
  showActions?: boolean;
  detailsTitle?: string;
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <article className="card p-5">
        <h2 className="block-title">{detailsTitle}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {FIRST_MESSAGE_ITEMS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-6 text-ink-soft">{PASSPORT_WARNING}</p>
      </article>
      <article className="card p-5">
        <h2 className="block-title">Companion travel</h2>
        <p className="mt-4 leading-7 text-ink-soft">{COMPANION_NOTE}</p>
      </article>
      <article className="card p-5">
        <h2 className="block-title">What the first reply covers</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
          {FIRST_REPLY_POINTS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {showActions ? (
          <div className="mt-5 flex flex-col gap-3">
            <Link className="btn btn-primary" href="/quote">
              Get a free quote
            </Link>
          </div>
        ) : null}
      </article>
    </div>
  );
}
