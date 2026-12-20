import Link from "next/link";
import { Logo } from "./Logo";

export function SiteFooter({ whatsappHref }: { whatsappHref: string }) {
  return (
    <footer className="site-footer mt-8 border-t border-line bg-teal-deep text-white">
      <div className="border-b border-white/10 bg-[#083532]">
        <div className="wrap py-4 text-sm leading-6 text-white">
          <p>
            <strong>We are a facilitator, not a hospital.</strong> Afiya Medical Travel coordinates
            appointments, travel support, and communication. Diagnosis, treatment, and hospital charges
            are decided by the treating hospital and its clinicians.
          </p>
          <p className="mt-2">
            Read our{" "}
            <Link href="/privacy" className="underline">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>
      <div className="wrap grid gap-8 py-12 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/80">
            Afiya Medical Travel coordinates treatment in Hyderabad for international patients:
            hospital matching, visa letters, interpreters, and recovery support.
          </p>
        </div>
        <div>
          <h2 className="serif text-xl">Visit & contact</h2>
          <p className="mt-3 text-sm leading-6 text-white/80">
            Hyderabad, Telangana, India
            <br />
            Rajiv Gandhi International Airport, Hyderabad
            <br />
            <a href={whatsappHref} className="underline" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </p>
        </div>
        <div>
          <h2 className="serif text-xl">Patients</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <Link href="/treatments" className="underline">Treatment guides</Link>
            <Link href="/start" className="underline">What to send first</Link>
            <Link href="/quote" className="underline">Free treatment quote</Link>
            <a href={whatsappHref} className="underline" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
            <Link href="/privacy" className="underline">Privacy policy</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-4 text-xs leading-5 text-white/70">
          Hospital quotes are issued after a clinical review of your reports. Typical stays are planning
          guides only. In an emergency, contact local emergency services.
        </p>
      </div>
    </footer>
  );
}
