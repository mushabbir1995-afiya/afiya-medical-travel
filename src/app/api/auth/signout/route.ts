import { cookies } from "next/headers";
import { SESSION_COOKIE, clearSessionCookie, destroySession } from "@/lib/auth";
import { assertSameOrigin, jsonError } from "@/lib/security";

export async function POST(request: Request) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  const store = await cookies();
  await destroySession(store.get(SESSION_COOKIE)?.value);
  await clearSessionCookie();
  return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
}

export async function GET() {
  return jsonError("Method not allowed.", 405);
}
