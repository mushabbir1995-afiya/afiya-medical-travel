import Link from "next/link";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/config";

export const metadata = { title: "Quote request received" };

export default async function QuoteReceivedPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = ref && /^AFIYA-[A-Z0-9]{6,12}$/.test(ref) ? ref : null;
  const wa = whatsappHref(
    reference
      ? `Hello Afiya Medical Travel, my tracking reference is ${reference}.`
      : undefined,
  );

  return (
    <main className="wrap py-16">
      <div className="card mx-auto max-w-xl p-8 text-center">
        <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Request received</p>
        <h1 className="serif mt-3 text-4xl text-teal-deep">Thank you. Your case is with our team.</h1>
        {reference ? (
          <p className="mt-5 text-lg">
            Tracking reference: <strong>{reference}</strong>
          </p>
        ) : (
          <p className="mt-5">Your request was saved. Keep the confirmation from the form submission.</p>
        )}
        <p className="mt-4 leading-7 text-ink-soft">
          Status starts as Received. Message us on WhatsApp with your tracking reference to follow the
          request, add visa or medical updates, and hear when a hospital quote is ready.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Message us on WhatsApp
          </a>
          <Link className="btn btn-outline" href="/">Return home</Link>
        </div>
      </div>
    </main>
  );
}
