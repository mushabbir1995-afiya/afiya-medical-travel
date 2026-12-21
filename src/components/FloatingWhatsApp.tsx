"use client";

import { useI18n } from "@/lib/use-i18n";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function FloatingWhatsApp({ href }: { href: string }) {
  const { t } = useI18n();
  return (
    <a
      className="btn btn-whatsapp float-wa"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("Chat with Niyyah Medical Travel on WhatsApp")}
    >
      <WhatsAppIcon size={20} />
      WhatsApp
    </a>
  );
}
