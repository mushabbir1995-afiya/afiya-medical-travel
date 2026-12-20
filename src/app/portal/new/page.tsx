import { redirect } from "next/navigation";
import { QuoteForm } from "@/components/QuoteForm";
import { getSessionUser } from "@/lib/auth";
import { listQuotesForUser } from "@/lib/quotes";

export const metadata = { title: "New treatment inquiry" };

export default async function PortalNewPage() {
  const user = await getSessionUser();
  if (!user) redirect("/sign-in");
  const latest = (await listQuotesForUser(user.id))[0];

  return (
    <main className="wrap py-12">
      <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Patient portal</p>
      <h1 className="serif mt-2 text-4xl text-teal-deep">New treatment inquiry</h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        This request is saved to your account. You can add visa, travel, or medical updates afterwards.
      </p>
      <div className="mt-8">
        <QuoteForm
          defaultName={user.fullName}
          defaultEmail={user.email}
          defaultPhone={latest?.phone}
          defaultCountry={latest?.country}
          signedIn
          successPath="portal"
        />
      </div>
    </main>
  );
}
