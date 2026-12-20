import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { sql } from "./db";

export const ADMIN_COOKIE = "afiya_admin";
const ADMIN_HOURS = 12;
const LOCAL_HASH_KEY = "local_admin_password_hash";

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

function sameSecret(left: string, right: string): boolean {
  const a = createHash("sha256").update(left).digest();
  const b = createHash("sha256").update(right).digest();
  return timingSafeEqual(a, b);
}

async function localAdminHash(): Promise<string | null> {
  if (process.env.NODE_ENV === "production") return null;
  const existing = await sql<{ value: string }>("select value from app_settings where key = $1", [LOCAL_HASH_KEY]);
  if (existing[0]?.value) return existing[0].value;

  const password = randomBytes(9).toString("base64url");
  const hash = await bcrypt.hash(password, 12);
  await sql(
    `insert into app_settings (key, value) values ($1, $2)
     on conflict (key) do nothing`,
    [LOCAL_HASH_KEY, hash],
  );
  const stored = await sql<{ value: string }>("select value from app_settings where key = $1", [LOCAL_HASH_KEY]);
  if (stored[0]?.value !== hash) return stored[0]?.value ?? null;

  await mkdir(".pglite", { recursive: true });
  await writeFile(".admin-local-password", `${password}\n`, { mode: 0o600 });
  console.info("Local admin password written to .admin-local-password");
  return hash;
}

export async function prepareLocalAdminPassword(): Promise<void> {
  if ((process.env.ADMIN_PASSWORD?.trim() ?? "") !== "") return;
  await localAdminHash();
}

export async function adminPasswordMatches(password: string): Promise<boolean> {
  const configured = process.env.ADMIN_PASSWORD?.trim() ?? "";
  if (configured) return sameSecret(password, configured);
  const hash = await localAdminHash();
  if (!hash) return false;
  return bcrypt.compare(password, hash);
}

export async function createAdminSession(): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + ADMIN_HOURS * 60 * 60 * 1000);
  await sql("delete from admin_sessions where expires_at < now()");
  await sql(
    "insert into admin_sessions (id, token_hash, expires_at) values ($1, $2, $3)",
    [randomUUID(), hashToken(token), expires.toISOString()],
  );
  return token;
}

export async function destroyAdminSession(token: string | undefined): Promise<void> {
  if (!token) return;
  await sql("delete from admin_sessions where token_hash = $1", [hashToken(token)]);
}

export async function hasAdminSession(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const rows = await sql<{ id: string }>(
    "select id from admin_sessions where token_hash = $1 and expires_at > now()",
    [hashToken(token)],
  );
  return Boolean(rows[0]);
}

export function readAdminToken(request: Request): string | undefined {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(/(?:^|;\s*)afiya_admin=([^;]+)/);
  return match?.[1] ? decodeURIComponent(match[1]) : undefined;
}

export async function isAdminRequest(request: Request): Promise<boolean> {
  return hasAdminSession(readAdminToken(request));
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return hasAdminSession(store.get(ADMIN_COOKIE)?.value);
}

export function adminCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_HOURS * 60 * 60,
  };
}

export async function setAdminCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, adminCookieOptions());
}

export async function clearAdminCookie(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, "", { ...adminCookieOptions(), maxAge: 0 });
}
