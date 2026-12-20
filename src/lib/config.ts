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

const WHATSAPP_DETAILS = [
  "Country:",
  "Treatment or diagnosis:",
  "Reports ready: yes or no",
  "Travel timeframe:",
  "Companion: yes or no",
  "Please do not send passport numbers in this first message.",
].join("\n");

export function whatsappInquiry(options?: { specialty?: string; reference?: string }): string {
  const help = options?.specialty
    ? `I would like help with ${options.specialty} in Hyderabad.`
    : "I would like help with treatment in Hyderabad.";
  const lines = ["Hello Niyyah Medical Travel,", help];
  if (options?.reference) lines.push(`Tracking reference: ${options.reference}`);
  lines.push(WHATSAPP_DETAILS);
  return lines.join("\n");
}

export const WHATSAPP_INQUIRY = whatsappInquiry();

export function whatsappHref(message = WHATSAPP_INQUIRY): string {
  return `https://wa.me/${getWhatsAppNumber()}?text=${encodeURIComponent(message)}`;
}

export const SITE = {
  name: "Niyyah Medical Travel",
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
