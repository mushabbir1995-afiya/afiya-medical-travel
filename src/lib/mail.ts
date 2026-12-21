import type { ConsultRequest } from "./consults";
import type { PartnerInquiry } from "./partners";
import type { QuoteRecord } from "./quotes";
import { getSpecialty } from "./specialties";

function notifyEmail(): string {
  return process.env.NOTIFY_EMAIL?.trim() ?? "";
}

function fromAddress(): string {
  return process.env.EMAIL_FROM?.trim() || "Niyyah Medical Travel <beth.t@example.com>";
}

async function sendNotice(subject: string, text: string, skipLabel: string): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim() ?? "";
  const to = notifyEmail();
  if (!apiKey || !to) {
    console.info(`${skipLabel} skipped: RESEND_API_KEY or NOTIFY_EMAIL is not set`);
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      authorization: `Bearer ${apiKey}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({
      from: fromAddress(),
      to: [to],
      subject,
      text,
    }),
  });

  if (!response.ok) {
    console.error(`${skipLabel} failed with status ${response.status}`);
  }
}

export async function notifyNewQuote(quote: QuoteRecord, fileCount = 0): Promise<void> {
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
    fileCount > 0
      ? `Open the admin page to update the status and open ${fileCount} privately stored report file${fileCount === 1 ? "" : "s"}. Report files are not attached to this email.`
      : "Open the admin page to update the status. No report files were attached to this request.",
  ].join("\n");

  await sendNotice(`New quote request ${quote.reference}`, text, "quote email");
}

export async function notifyPartnerInquiry(inquiry: PartnerInquiry): Promise<void> {
  const text = [
    `New partner inquiry ${inquiry.reference}`,
    "",
    `Name: ${inquiry.full_name}`,
    `Applying as: ${inquiry.applicant_type || "Organisation"}`,
    `Organisation: ${inquiry.organisation}`,
    `Country: ${inquiry.country}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone}`,
    "",
    "Message:",
    inquiry.message,
  ].join("\n");

  await sendNotice(`New partner inquiry ${inquiry.reference}`, text, "partner email");
}

export async function notifyConsultRequest(request: ConsultRequest): Promise<void> {
  const specialty = getSpecialty(request.specialty)?.name ?? request.specialty;
  const text = [
    `New consultation request ${request.reference}`,
    "",
    `Name: ${request.full_name}`,
    `Country: ${request.country}`,
    `Email: ${request.email}`,
    `Phone: ${request.phone}`,
    `Request: ${request.request_type}`,
    `Specialty: ${specialty}`,
    `Preferred language: ${request.language || "Not stated"}`,
    "",
    "Note:",
    request.note,
    "",
    "This request does not include a payment. Confirm the specialist, the fee, and the next step with the patient.",
  ].join("\n");

  await sendNotice(`New consultation request ${request.reference}`, text, "consultation email");
}
