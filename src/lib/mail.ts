import type { QuoteRecord } from "./quotes";
import { getSpecialty } from "./specialties";

function notifyEmail(): string {
  return process.env.NOTIFY_EMAIL?.trim() ?? "";
}

function fromAddress(): string {
  return process.env.EMAIL_FROM?.trim() || "Afiya Medical Travel <beth.t@example.com>";
}

export async function notifyNewQuote(quote: QuoteRecord): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const to = notifyEmail();
  if (!apiKey || !to) {
    console.info("quote email skipped: RESEND_API_KEY or NOTIFY_EMAIL is not set");
    return;
  }

  const specialty = getSpecialty(quote.specialty)?.name ?? quote.specialty;
  const text = [
    `New quote request ${quote.reference}`,
    "",
    `Name: ${quote.full_name}`,
    `Country: ${quote.country}`,
    `Email: ${quote.email}`,
    `Phone: ${quote.phone}`,
    `Specialty: ${specialty}`,
    `Procedure: ${quote.procedure || "To be confirmed"}`,
    `Timeframe: ${quote.timeframe}`,
    `Status: ${quote.status}`,
    "",
    "Medical summary:",
    quote.medical_summary,
    "",
    "Open the admin page to update the status. Medical files are not attached; this site does not store uploaded medical files.",
  ].join("\n");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [to],
      subject: `New quote request ${quote.reference}`,
      text,
    }),
  });

  if (!response.ok) {
    console.error(`quote email failed with status ${response.status}`);
  }
}
