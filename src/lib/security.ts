import { randomUUID } from "node:crypto";
import { sql } from "./db";

const buckets = new Map<string, { count: number; resetAt: number }>();

export function clientKey(request: Request, scope: string): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwarded || request.headers.get("x-real-ip") || "local";
  return `${scope}:${ip}`;
}

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (current.count >= limit) return false;
  current.count += 1;
  return true;
}

async function storedCount(key: string, windowMs: number): Promise<number> {
  const since = new Date(Date.now() - windowMs).toISOString();
  const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  await sql("delete from rate_limit_events where created_at < $1", [cutoff]);
  const rows = await sql<{ count: string }>(
    "select count(*)::text as count from rate_limit_events where bucket = $1 and created_at >= $2",
    [key, since],
  );
  return Number(rows[0]?.count ?? 0);
}

export async function loginLimitReached(key: string, limit: number, windowMs: number): Promise<boolean> {
  return (await storedCount(key, windowMs)) >= limit;
}

export async function recordRateLimit(key: string): Promise<void> {
  await sql("insert into rate_limit_events (id, bucket) values ($1, $2)", [randomUUID(), key]);
}

export function honeypotFilled(body: Record<string, unknown>): boolean {
  return cleanText(body.website, 80).length > 0 || cleanText(body.company, 80).length > 0;
}

export function rejectsFileUpload(request: Request): Response | null {
  const type = (request.headers.get("content-type") ?? "").toLowerCase();
  if (type.includes("multipart/form-data")) {
    return jsonError("This form does not accept file uploads. Medical files are not stored in our database.", 400);
  }
  return null;
}

/** Reject cross-site state changes. Do not compare Origin with Host: the published host rewrites Host. */
export function assertSameOrigin(request: Request): Response | null {
  const site = request.headers.get("sec-fetch-site");
  if (site) {
    if (site === "same-origin" || site === "none") return null;
    return Response.json({ error: "Request blocked." }, { status: 403 });
  }
  const origin = request.headers.get("origin");
  if (!origin || origin === "null") {
    return Response.json({ error: "Request blocked." }, { status: 403 });
  }
  return null;
}

export function cleanText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export function cleanMultiline(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, max);
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

export function isPhone(value: string): boolean {
  return /^[+0-9()\-\s]{7,40}$/.test(value);
}

export function jsonError(message: string, status: number): Response {
  return Response.json({ error: message }, { status, headers: { "cache-control": "no-store" } });
}
