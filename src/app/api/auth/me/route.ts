import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  return Response.json(
    { user: user ? { fullName: user.fullName, email: user.email } : null },
    { headers: { "cache-control": "private, no-store" } },
  );
}
