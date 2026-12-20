import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { getSessionUser } from "@/lib/auth";

export const metadata = { title: "Patient sign in" };

export default async function SignInPage() {
  const user = await getSessionUser();
  if (user) redirect("/portal");

  return (
    <main className="wrap py-14">
      <h1 className="serif text-center text-4xl text-teal-deep">Patient sign in</h1>
      <p className="mx-auto mt-3 max-w-md text-center text-ink-soft">
        View quote requests, track status, and add follow-up notes for the care team.
      </p>
      <div className="mt-8">
        <AuthForm mode="signin" />
      </div>
    </main>
  );
}
