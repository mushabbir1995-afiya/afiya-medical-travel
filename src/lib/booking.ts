function publicHttpsUrl(value: string | undefined): string {
  const raw = value?.trim() ?? "";
  if (!raw) return "";
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export function getConsultBookingUrl(): string {
  return publicHttpsUrl(process.env.CONSULT_BOOKING_URL || process.env.NEXT_PUBLIC_CONSULT_BOOKING_URL);
}

export function getConsultPaymentUrl(): string {
  return publicHttpsUrl(process.env.CONSULT_PAYMENT_URL || process.env.NEXT_PUBLIC_CONSULT_PAYMENT_URL);
}

const CAL_HOSTS = new Set(["cal.com", "www.cal.com", "app.cal.com", "cal.eu", "www.cal.eu"]);

export type CalcomEmbed = {
  calLink: string;
  origin: string;
  scriptSrc: string;
  href: string;
};

export function getCalcomEmbed(): CalcomEmbed | null {
  const raw =
    process.env.CALCOM_URL?.trim() ||
    process.env.NEXT_PUBLIC_CALCOM_URL?.trim() ||
    process.env.CONSULT_BOOKING_URL?.trim() ||
    process.env.NEXT_PUBLIC_CONSULT_BOOKING_URL?.trim() ||
    "";
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || !CAL_HOSTS.has(url.hostname)) return null;
    const path = url.pathname.replace(/\/+$/, "").replace(/\/embed$/, "");
    if (!path || path === "/") return null;
    const calLink = path.replace(/^\//, "");
    const european = url.hostname === "cal.eu" || url.hostname === "www.cal.eu";
    const origin = european ? "https://cal.eu" : "https://app.cal.com";
    const scriptSrc = european ? "https://cal.eu/embed.js" : "https://app.cal.com/embed/embed.js";
    const publicHost = european ? "cal.eu" : "cal.com";
    return {
      calLink,
      origin,
      scriptSrc,
      href: `https://${publicHost}/${calLink}`,
    };
  } catch {
    return null;
  }
}
