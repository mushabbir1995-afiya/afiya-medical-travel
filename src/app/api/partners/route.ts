import { notifyPartnerInquiry } from "@/lib/mail";
import { PARTNER_APPLICANT_TYPES } from "@/lib/partner-types";
import { createPartnerInquiry } from "@/lib/partners";
import { COUNTRIES } from "@/lib/specialties";
import {
  assertSameOrigin,
  cleanMultiline,
  cleanText,
  clientKey,
  honeypotFilled,
  isEmail,
  isPhone,
  jsonError,
  rateLimit,
  rejectsFileUpload,
} from "@/lib/security";

export async function POST(request: Request) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  const upload = rejectsFileUpload(request);
  if (upload) return upload;
  if (!rateLimit(clientKey(request, "partner"), 8, 15 * 60 * 1000)) {
    return jsonError("Too many requests. Please wait a few minutes and try again.", 429);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("Please send the form again.", 400);
  }

  if (honeypotFilled(body)) {
    return Response.json({ ok: true, reference: "NIYYAH-RECEIVED" });
  }

  const fullName = cleanText(body.fullName, 120);
  const organisation = cleanText(body.organisation, 160);
  const applicantType = cleanText(body.applicantType, 40);
  const country = cleanText(body.country, 80);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const message = cleanMultiline(body.message, 2000);

  if (fullName.length < 2) return jsonError("Please enter your full name.", 400);
  if (!PARTNER_APPLICANT_TYPES.includes(applicantType as (typeof PARTNER_APPLICANT_TYPES)[number])) {
    return jsonError("Please choose whether you are a hospital, clinic, organisation, or agent.", 400);
  }
  if (organisation.length < 2) {
    return jsonError("Please enter your organisation, hospital, clinic, or agency.", 400);
  }
  if (!COUNTRIES.includes(country as (typeof COUNTRIES)[number])) {
    return jsonError("Please choose your country.", 400);
  }
  if (!isEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (!isPhone(phone)) return jsonError("Please enter a valid WhatsApp or phone number.", 400);
  if (message.length < 12) return jsonError("Please write a short message so our team can reply.", 400);

  const inquiry = await createPartnerInquiry({
    fullName,
    organisation,
    applicantType: applicantType as (typeof PARTNER_APPLICANT_TYPES)[number],
    country,
    email,
    phone,
    message,
  });

  await notifyPartnerInquiry(inquiry).catch(() => {
    console.error("partner email failed");
  });

  return Response.json(
    { ok: true, reference: inquiry.reference },
    { headers: { "cache-control": "no-store" } },
  );
}
