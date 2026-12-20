import { cookies } from "next/headers";
import { ADMIN_COOKIE, clearAdminCookie, destroyAdminSession } from "@/lib/admin";
import { assertSameOrigin, jsonError } from "@/lib/security";

export async function POST(request: Request) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  const store = await cookies();
  await destroyAdminSession(store.get(ADMIN_COOKIE)?.value);
  await clearAdminCookie();
  return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
}

export async function GET() {
  return jsonError("Method not allowed.", 405);
}
