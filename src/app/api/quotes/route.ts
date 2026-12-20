import { getSessionUserFromRequest } from "@/lib/auth";
import { rememberClaim } from "@/lib/claim";
import { notifyNewQuote } from "@/lib/mail";
import { createQuote } from "@/lib/quotes";
import {
  COUNTRIES,
  SPECIALTY_IDS,
  TIMEFRAMES,
} from "@/lib/specialties";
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
  if (!rateLimit(clientKey(request, "quote"), 8, 15 * 60 * 1000)) {
    return jsonError("Too many requests. Please wait a few minutes and try again.", 429);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("Please send the form again.", 400);
  }

  if (honeypotFilled(body)) {
    return Response.json({ ok: true, reference: "AFIYA-RECEIVED" });
  }

  const fullName = cleanText(body.fullName, 120);
  const country = cleanText(body.country, 80);
  const email = cleanText(body.email, 254).toLowerCase();
  const phone = cleanText(body.phone, 40);
  const specialty = cleanText(body.specialty, 40);
  const procedure = cleanText(body.procedure, 160);
  const timeframe = cleanText(body.timeframe, 80);
  const medicalSummary = cleanMultiline(body.medicalSummary, 4000);

  if (fullName.length < 2) return jsonError("Please enter your full name.", 400);
  if (!COUNTRIES.includes(country as (typeof COUNTRIES)[number])) {
    return jsonError("Please choose your country of residence.", 400);
  }
  if (!isEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (!isPhone(phone)) return jsonError("Please enter a valid WhatsApp or phone number.", 400);
  if (!SPECIALTY_IDS.includes(specialty)) return jsonError("Please choose a specialty.", 400);
  if (!TIMEFRAMES.includes(timeframe as (typeof TIMEFRAMES)[number])) {
    return jsonError("Please choose a preferred travel timeframe.", 400);
  }
  if (medicalSummary.length < 12) {
    return jsonError("Please share a short medical summary so our team can review your case.", 400);
  }

  const user = await getSessionUserFromRequest(request);
  const quote = await createQuote({
    userId: user?.id ?? null,
    fullName,
    country,
    email,
    phone,
    specialty,
    procedure,
    timeframe,
    medicalSummary,
  });

  if (!user) await rememberClaim(quote.id);
  await notifyNewQuote(quote).catch(() => {
    console.error("quote email failed");
  });

  return Response.json(
    { ok: true, reference: quote.reference, id: quote.id, linked: Boolean(user) },
    { headers: { "cache-control": "no-store" } },
  );
}
