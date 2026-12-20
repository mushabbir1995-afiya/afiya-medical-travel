import { createHash, randomBytes, randomUUID } from "node:crypto";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { sql } from "./db";

export const SESSION_COOKIE = "afiya_session";
const SESSION_DAYS = 14;

export type SessionUser = {
  id: string;
  email: string;
  fullName: string;
};

type UserRow = {
  id: string;
  email: string;
  full_name: string;
  password_hash: string;
};

function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, passwordHash: string): Promise<boolean> {
  return bcrypt.compare(password, passwordHash);
}

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const rows = await sql<UserRow>(
    "select id, email, full_name, password_hash from users where email = $1",
    [email],
  );
  return rows[0] ?? null;
}

export async function createUser(email: string, fullName: string, password: string): Promise<SessionUser> {
  const id = randomUUID();
  const passwordHash = await hashPassword(password);
  await sql(
    "insert into users (id, email, password_hash, full_name) values ($1, $2, $3, $4)",
    [id, email, passwordHash, fullName],
  );
  return { id, email, fullName };
}

export async function createSession(userId: string): Promise<string> {
  const token = randomBytes(32).toString("hex");
  const id = randomUUID();
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await sql("delete from sessions where expires_at < now()");
  await sql(
    "insert into sessions (id, user_id, token_hash, expires_at) values ($1, $2, $3, $4)",
    [id, userId, hashToken(token), expires.toISOString()],
  );
  return token;
}

export async function destroySession(token: string | undefined): Promise<void> {
  if (!token) return;
  await sql("delete from sessions where token_hash = $1", [hashToken(token)]);
}

export async function getUserBySessionToken(token: string | undefined): Promise<SessionUser | null> {
  if (!token) return null;
  const rows = await sql<{ id: string; email: string; full_name: string }>(
    `select u.id, u.email, u.full_name
     from sessions s
     join users u on u.id = s.user_id
     where s.token_hash = $1 and s.expires_at > now()`,
    [hashToken(token)],
  );
  const row = rows[0];
  if (!row) return null;
  return { id: row.id, email: row.email, fullName: row.full_name };
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  return getUserBySessionToken(store.get(SESSION_COOKIE)?.value);
}

export async function getSessionUserFromRequest(request: Request): Promise<SessionUser | null> {
  const cookie = request.headers.get("cookie") ?? "";
  const match = cookie.match(/(?:^|;\s*)afiya_session=([^;]+)/);
  const token = match?.[1] ? decodeURIComponent(match[1]) : undefined;
  return getUserBySessionToken(token);
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  };
}

export async function setSessionCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, token, sessionCookieOptions());
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", { ...sessionCookieOptions(), maxAge: 0 });
}
