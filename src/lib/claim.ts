import { cookies } from "next/headers";

export const CLAIM_COOKIE = "afiya_claim";

export function parseClaimIds(raw: string | undefined): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string" && id.length <= 64).slice(0, 10);
  } catch {
    return [];
  }
}

export async function readClaimIds(): Promise<string[]> {
  const store = await cookies();
  return parseClaimIds(store.get(CLAIM_COOKIE)?.value);
}

export async function rememberClaim(quoteId: string): Promise<void> {
  const store = await cookies();
  const ids = parseClaimIds(store.get(CLAIM_COOKIE)?.value);
  if (!ids.includes(quoteId)) ids.push(quoteId);
  store.set(CLAIM_COOKIE, JSON.stringify(ids.slice(-10)), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
}

export async function clearClaimCookie(): Promise<void> {
  const store = await cookies();
  store.set(CLAIM_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
