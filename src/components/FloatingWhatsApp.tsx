import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp({ href }: { href: string }) {
  return (
    <a
      className="btn btn-whatsapp float-wa"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Niyyah Medical Travel on WhatsApp"
    >
      <WhatsAppIcon size={20} />
      WhatsApp
    </a>
  );
}
