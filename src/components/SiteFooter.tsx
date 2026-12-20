import Link from "next/link";
import { Logo } from "./Logo";

export function SiteFooter({ whatsappHref }: { whatsappHref: string }) {
  return (
    <footer className="site-footer border-t border-line">
      <div className="footer-note">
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
      <div className="wrap grid gap-8 py-10 md:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/75">
            Afiya Medical Travel coordinates treatment in Hyderabad for international patients:
            hospital matching, visa letters, interpreters, and recovery support.
          </p>
        </div>
        <div>
          <h2 className="serif text-lg">Visit & contact</h2>
          <p className="mt-3 text-sm leading-6 text-white/75">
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
          <h2 className="serif text-lg">Patients</h2>
          <div className="footer-links mt-3 flex flex-col gap-2 text-sm">
            <Link href="/treatments">Treatment guides</Link>
            <Link href="/start">What to send first</Link>
            <Link href="/quote">Free treatment quote</Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
            <Link href="/privacy">Privacy policy</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-4 text-xs leading-5 text-white/65">
          Hospital quotes are issued after a clinical review of your reports. Typical stays are planning
          guides only. In an emergency, contact local emergency services.
        </p>
      </div>
    </footer>
  );
}
