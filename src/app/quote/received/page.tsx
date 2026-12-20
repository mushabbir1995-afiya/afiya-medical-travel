import Link from "next/link";

export const metadata = { title: "Quote request received" };

export default async function QuoteReceivedPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const reference = ref && /^AFIYA-[A-Z0-9]{6,12}$/.test(ref) ? ref : null;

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
          Status starts as Received. Create a patient account with the same email on this device to follow
          the request, add visa or medical updates, and see when a hospital quote is ready.
        </p>
        <div className="mt-8 flex flex-col gap-3">
          <Link className="btn btn-primary" href="/sign-up">Create a patient account</Link>
          <Link className="btn btn-outline" href="/portal">Open patient portal</Link>
          <Link className="btn btn-outline" href="/">Return home</Link>
        </div>
      </div>
    </main>
  );
}
