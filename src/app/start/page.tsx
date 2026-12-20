import Link from "next/link";
import { StartGuide } from "@/components/StartGuide";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappHref } from "@/lib/config";

export const metadata = {
  title: "What to send first",
  description:
    "What to include in a first message to Afiya Medical Travel, how companion travel is planned, and how the first reply works.",
};

export default function StartPage() {
  const wa = whatsappHref(
    "Hello Afiya Medical Travel, I would like to start with a short summary for care in Hyderabad.",
  );

  return (
    <main className="wrap page-main">
      <p className="eyebrow">Before you write</p>
      <h1 className="serif section-title">What to send first</h1>
      <p className="section-copy max-w-3xl">
        A short first message is enough to start. Afiya Medical Travel is a facilitator, not a hospital.
        Use WhatsApp or the quote form. Do not send passport numbers in the first message.
      </p>
      <div className="mt-8">
        <StartGuide />
      </div>
      <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
        <Link className="btn btn-primary" href="/quote">
          Get a free quote
        </Link>
        <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon />
          WhatsApp a coordinator
        </a>
      </div>
    </main>
  );
}
