import Link from "next/link";
import { Logo } from "./Logo";

export function SiteFooter({ whatsappHref }: { whatsappHref: string }) {
  return (
    <footer className="mt-16 border-t border-line bg-teal-deep text-white">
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
            Rajiv Gandhi International Airport (HYD)
            <br />
            <a href={whatsappHref} className="underline" target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </p>
        </div>
        <div>
          <h2 className="serif text-xl">Patients</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <Link href="/quote" className="underline">Free treatment quote</Link>
            <Link href="/portal" className="underline">Patient portal</Link>
            <Link href="/sign-up" className="underline">Create an account</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-4 text-xs leading-5 text-white/70">
          Indicative costs are estimates in USD for planning only. Final hospital packages depend on
          diagnosis, implants, room category, and length of stay. Afiya Medical Travel is a facilitation
          service and does not replace a licensed physician’s advice. In an emergency, contact local
          emergency services.
        </p>
      </div>
    </footer>
  );
}
