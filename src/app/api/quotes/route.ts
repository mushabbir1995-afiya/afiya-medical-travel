import { getSessionUserFromRequest } from "@/lib/auth";
import { rememberClaim } from "@/lib/claim";
import { notifyNewQuote } from "@/lib/mail";
import { createQuote, deleteQuote, saveQuoteFiles } from "@/lib/quotes";
import { readReportFiles, REPORT_MAX_BYTES } from "@/lib/report-files";
import { isPatientLanguage } from "@/lib/languages";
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
} from "@/lib/security";

type QuoteFields = {
  fullName: string;
  country: string;
  email: string;
  phone: string;
  specialty: string;
  procedure: string;
  timeframe: string;
  language: string;
  medicalSummary: string;
  website: string;
};

async function readSubmission(request: Request): Promise<{ fields: QuoteFields; files: File[] } | Response> {
  const type = (request.headers.get("content-type") ?? "").toLowerCase();
  if (type.includes("multipart/form-data")) {
    const length = Number(request.headers.get("content-length") ?? "0");
    if (length > REPORT_MAX_BYTES + 512 * 1024) {
      return jsonError("Please keep the attached reports to 4 MB in total.", 400);
    }
    const form = await request.formData();
    const files = form.getAll("reports").filter((item): item is File => item instanceof File);
    return {
      fields: {
        fullName: String(form.get("fullName") ?? ""),
        country: String(form.get("country") ?? ""),
        email: String(form.get("email") ?? ""),
        phone: String(form.get("phone") ?? ""),
        specialty: String(form.get("specialty") ?? ""),
        procedure: String(form.get("procedure") ?? ""),
        timeframe: String(form.get("timeframe") ?? ""),
        language: String(form.get("language") ?? ""),
        medicalSummary: String(form.get("medicalSummary") ?? ""),
        website: String(form.get("website") ?? ""),
      },
      files,
    };
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("Please send the form again.", 400);
  }
  return {
    fields: {
      fullName: String(body.fullName ?? ""),
      country: String(body.country ?? ""),
      email: String(body.email ?? ""),
      phone: String(body.phone ?? ""),
      specialty: String(body.specialty ?? ""),
      procedure: String(body.procedure ?? ""),
      timeframe: String(body.timeframe ?? ""),
      language: String(body.language ?? ""),
      medicalSummary: String(body.medicalSummary ?? ""),
      website: String(body.website ?? ""),
    },
    files: [],
  };
}

export async function POST(request: Request) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  if (!rateLimit(clientKey(request, "quote"), 8, 15 * 60 * 1000)) {
    return jsonError("Too many requests. Please wait a few minutes and try again.", 429);
  }

  const submission = await readSubmission(request);
  if (submission instanceof Response) return submission;
  const { fields, files } = submission;

  if (honeypotFilled({ website: fields.website })) {
    return Response.json({ ok: true, reference: "NIYYAH-RECEIVED" });
  }

  const fullName = cleanText(fields.fullName, 120);
  const country = cleanText(fields.country, 80);
  const email = cleanText(fields.email, 254).toLowerCase();
  const phone = cleanText(fields.phone, 40);
  const specialty = cleanText(fields.specialty, 40);
  const procedure = cleanText(fields.procedure, 160);
  const timeframe = cleanText(fields.timeframe, 80);
  const language = cleanText(fields.language, 40);
  const medicalSummary = cleanMultiline(fields.medicalSummary, 4000);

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
  if (language && !isPatientLanguage(language)) {
    return jsonError("Please choose a preferred language.", 400);
  }
  const summaryWithLanguage = language
    ? `Preferred language: ${language}\n\n${medicalSummary}`
    : medicalSummary;

  const reports = await readReportFiles(files);
  if (reports.error) return jsonError(reports.error, 400);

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
    medicalSummary: summaryWithLanguage,
  });

  try {
    await saveQuoteFiles(quote.id, reports.files);
  } catch {
    await deleteQuote(quote.id).catch(() => undefined);
    return jsonError("We could not store the attached reports. Please try again.", 500);
  }

  if (!user) await rememberClaim(quote.id);
  await notifyNewQuote(quote, reports.files.length).catch(() => {
    console.error("quote email failed");
  });

  return Response.json(
    { ok: true, reference: quote.reference, id: quote.id, linked: Boolean(user), files: reports.files.length },
    { headers: { "cache-control": "no-store" } },
  );
}
