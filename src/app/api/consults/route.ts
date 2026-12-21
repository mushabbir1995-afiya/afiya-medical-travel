import { notifyConsultRequest } from "@/lib/mail";
import { createConsultRequest } from "@/lib/consults";
import { isPatientLanguage } from "@/lib/languages";
import { COUNTRIES, SPECIALTY_IDS } from "@/lib/specialties";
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

const REQUEST_TYPES = ["Video consultation", "Second opinion"] as const;

export async function POST(request: Request) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  const upload = rejectsFileUpload(request);
  if (upload) return upload;
  if (!rateLimit(clientKey(request, "consult"), 8, 15 * 60 * 1000)) {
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
  const country = cleanText(body.country, 80);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const requestType = cleanText(body.requestType, 40);
  const specialty = cleanText(body.specialty, 80);
  const language = cleanText(body.language, 40);
  const note = cleanMultiline(body.note, 2000);

  if (fullName.length < 2) return jsonError("Please enter your full name.", 400);
  if (!COUNTRIES.includes(country as (typeof COUNTRIES)[number])) {
    return jsonError("Please choose your country.", 400);
  }
  if (!isEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (!isPhone(phone)) return jsonError("Please enter a valid WhatsApp or phone number.", 400);
  if (!REQUEST_TYPES.includes(requestType as (typeof REQUEST_TYPES)[number])) {
    return jsonError("Please choose video consultation or second opinion.", 400);
  }
  if (!SPECIALTY_IDS.includes(specialty)) return jsonError("Please choose a specialty.", 400);
  if (language && !isPatientLanguage(language)) return jsonError("Please choose a preferred language.", 400);
  if (note.length < 12) return jsonError("Please write a short note so our team can reply.", 400);

  const saved = await createConsultRequest({
    fullName,
    country,
    email,
    phone,
    requestType,
    specialty,
    language,
    note,
  });

  await notifyConsultRequest(saved).catch(() => {
    console.error("consultation email failed");
  });

  return Response.json(
    { ok: true, reference: saved.reference },
    { headers: { "cache-control": "no-store" } },
  );
}
