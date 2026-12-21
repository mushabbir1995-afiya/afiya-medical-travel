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
