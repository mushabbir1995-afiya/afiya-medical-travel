import { createSession, createUser, findUserByEmail, setSessionCookie } from "@/lib/auth";
import { clearClaimCookie, readClaimIds } from "@/lib/claim";
import { claimQuotesForUser } from "@/lib/quotes";
import {
  assertSameOrigin,
  cleanText,
  clientKey,
  honeypotFilled,
  isEmail,
  jsonError,
  rateLimit,
  rejectsFileUpload,
} from "@/lib/security";

export async function POST(request: Request) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  const upload = rejectsFileUpload(request);
  if (upload) return upload;
  if (!rateLimit(clientKey(request, "signup"), 8, 15 * 60 * 1000)) {
    return jsonError("Too many attempts. Please wait and try again.", 429);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("Please send the form again.", 400);
  }

  if (honeypotFilled(body)) {
    return Response.json({ ok: true });
  }

  const fullName = cleanText(body.fullName, 120);
  const email = cleanText(body.email, 254).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";

  if (fullName.length < 2) return jsonError("Please enter your full name.", 400);
  if (!isEmail(email)) return jsonError("Please enter a valid email address.", 400);
  if (password.length < 8 || password.length > 128) {
    return jsonError("Please choose a password of at least 8 characters.", 400);
  }

  const existing = await findUserByEmail(email);
  if (existing) return jsonError("An account with this email already exists. Please sign in.", 409);

  const user = await createUser(email, fullName, password);
  const claimIds = await readClaimIds();
  await claimQuotesForUser(user.id, user.email, claimIds);
  await clearClaimCookie();

  const token = await createSession(user.id);
  await setSessionCookie(token);

  return Response.json(
    { ok: true, user: { fullName: user.fullName, email: user.email } },
    { headers: { "cache-control": "no-store" } },
  );
}
