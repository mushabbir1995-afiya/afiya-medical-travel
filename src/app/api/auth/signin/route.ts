import {
  createSession,
  findUserByEmail,
  setSessionCookie,
  verifyPassword,
} from "@/lib/auth";
import { clearClaimCookie, readClaimIds } from "@/lib/claim";
import { claimQuotesForUser } from "@/lib/quotes";
import {
  assertSameOrigin,
  cleanText,
  clientKey,
  isEmail,
  jsonError,
  rateLimit,
} from "@/lib/security";

export async function POST(request: Request) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  if (!rateLimit(clientKey(request, "signin"), 12, 15 * 60 * 1000)) {
    return jsonError("Too many attempts. Please wait and try again.", 429);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("Please send the form again.", 400);
  }

  const email = cleanText(body.email, 254).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  if (!isEmail(email) || password.length < 1 || password.length > 128) {
    return jsonError("Email or password is incorrect.", 401);
  }

  const user = await findUserByEmail(email);
  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return jsonError("Email or password is incorrect.", 401);
  }

  const claimIds = await readClaimIds();
  await claimQuotesForUser(user.id, user.email, claimIds);
  await clearClaimCookie();

  const token = await createSession(user.id);
  await setSessionCookie(token);

  return Response.json(
    { ok: true, user: { fullName: user.full_name, email: user.email } },
    { headers: { "cache-control": "no-store" } },
  );
}
