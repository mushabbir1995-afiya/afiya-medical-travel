import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { getSessionUser } from "@/lib/auth";

export const metadata = { title: "Create a patient account" };

export default async function SignUpPage() {
  const user = await getSessionUser();
  if (user) redirect("/portal");

  return (
    <main className="wrap py-14">
      <h1 className="serif text-center text-4xl text-teal-deep">Create a patient account</h1>
      <p className="mx-auto mt-3 max-w-md text-center text-ink-soft">
        Use the same email as your quote request. Account creation takes a minute, with no email confirmation step.
      </p>
      <div className="mt-8">
        <AuthForm mode="signup" />
      </div>
    </main>
  );
}
