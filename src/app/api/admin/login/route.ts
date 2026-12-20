import {
  adminPasswordMatches,
  createAdminSession,
  setAdminCookie,
} from "@/lib/admin";
import {
  assertSameOrigin,
  clientKey,
  honeypotFilled,
  jsonError,
  loginLimitReached,
  recordRateLimit,
  rejectsFileUpload,
} from "@/lib/security";

export async function POST(request: Request) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  const upload = rejectsFileUpload(request);
  if (upload) return upload;
  const adminBucket = clientKey(request, "admin-login");
  if (await loginLimitReached(adminBucket, 8, 15 * 60 * 1000)) {
    return jsonError("Too many attempts. Please wait and try again.", 429);
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("Please send the form again.", 400);
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (honeypotFilled(body) || password.length < 1 || password.length > 128 || !(await adminPasswordMatches(password))) {
    await recordRateLimit(adminBucket);
    return jsonError("Password is incorrect.", 401);
  }

  const token = await createAdminSession();
  await setAdminCookie(token);
  return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
}
