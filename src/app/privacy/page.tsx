import Link from "next/link";

export const metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <main className="wrap py-12">
      <p className="text-sm font-semibold tracking-[0.16em] text-copper uppercase">Privacy policy</p>
      <h1 className="serif mt-2 text-4xl text-teal-deep">How Afiya Medical Travel handles your information</h1>
      <p className="mt-4 max-w-3xl leading-7 text-ink-soft">
        Afiya Medical Travel is a facilitation service based in Hyderabad, India. We are not a hospital
        and we do not provide medical treatment. This policy explains what we collect when you request
        a quote, create a patient account, or contact us.
      </p>

      <div className="mt-8 grid gap-5">
        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">What we collect</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-ink-soft">
            <li>Quote details: name, country of residence, email, WhatsApp or phone number, specialty, procedure, travel timeframe, and the medical summary you choose to share. The quote form does not accept medical file uploads, and uploaded medical files are not stored in our database.</li>
            <li>Account details: name, email, and a hashed password if you create a patient portal account.</li>
            <li>Follow-up notes you add to a saved request, such as travel dates or medical updates.</li>
            <li>A session cookie so you can stay signed in, and a short-lived cookie that can attach a quote submitted on this device to an account created with the same email.</li>
          </ul>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">How we use it</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            We use this information to review your request, coordinate with partner hospitals, prepare a
            hospital quote, arrange invitation letters and travel support, and reply to you. When a new quote
            request is saved, we send an email notice to the coordination team. The site owner can review
            requests and update their status on a password-protected admin page. We do not sell patient information.
          </p>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">Who we share it with</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            We may share relevant medical and contact details with the hospital or clinic reviewing your
            case, and with interpreters or local support partners when that is needed to coordinate your
            care journey. If you message us on WhatsApp, that conversation is also handled by WhatsApp
            under its own terms.
          </p>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">Medical information</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            Please share only what is needed for an initial review. Do not send passport numbers or full
            identity documents through the public quote form. The form does not accept medical file uploads,
            and we do not store uploaded medical files in the database. Share detailed reports later through
            a secure channel we confirm with you. Hospital records remain with the treating hospital.
          </p>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">Your choices</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            You can browse the site and request a quote without creating an account. You can sign out of
            the patient portal at any time. To ask about access, correction, or deletion of a request,
            contact the coordination team through the{" "}
            <Link href="/quote" className="font-semibold text-teal underline">
              quote form
            </Link>{" "}
            or WhatsApp and include your tracking reference.
          </p>
        </section>

        <section className="card p-6">
          <h2 className="serif text-2xl text-teal-deep">Facilitator notice</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            We are a facilitator, not a hospital. Clinical decisions, admission, donor or ART eligibility,
            and final charges are the responsibility of the authorised hospital or registered clinic.
          </p>
        </section>
      </div>
    </main>
  );
}
