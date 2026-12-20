/** Digits only, country code included. Replace the placeholder with the live WhatsApp Business number. */
export const WHATSAPP_PLACEHOLDER = "910000000000";

export function getWhatsAppNumber(): string {
  const raw =
    process.env.WHATSAPP_NUMBER?.trim() ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
    WHATSAPP_PLACEHOLDER;
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 8 ? digits : WHATSAPP_PLACEHOLDER;
}

export function isWhatsAppPlaceholder(number = getWhatsAppNumber()): boolean {
  return number === WHATSAPP_PLACEHOLDER;
}

export const WHATSAPP_INQUIRY =
  "Hello Afiya Medical Travel, I would like a free treatment quote for care in Hyderabad.";

export function whatsappHref(message = WHATSAPP_INQUIRY): string {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

export const SITE = {
  name: "Afiya Medical Travel",
  city: "Hyderabad, India",
  tagline: "Treatment in Hyderabad, coordinated from first report to recovery.",
};

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.URL?.trim() ||
    "https://afiya-medical-travel.netlify.app";
  return raw.replace(/\/$/, "");
}
