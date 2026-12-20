import { randomBytes, randomUUID } from "node:crypto";
import { sql } from "./db";
import type { QuoteStatus } from "./specialties";

export type QuoteRecord = {
  id: string;
  reference: string;
  user_id: string | null;
  full_name: string;
  country: string;
  email: string;
  phone: string;
  specialty: string;
  procedure: string | null;
  timeframe: string;
  medical_summary: string;
  status: QuoteStatus;
  created_at: string;
  updated_at: string;
};

export type QuoteNote = {
  id: string;
  quote_id: string;
  body: string;
  created_at: string;
};

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeReference(): string {
  const bytes = randomBytes(6);
  let out = "";
  for (const byte of bytes) out += ALPHABET[byte % ALPHABET.length];
  return `NIYYAH-${out}`;
}

export async function createQuote(input: {
  userId: string | null;
  fullName: string;
  country: string;
  email: string;
  phone: string;
  specialty: string;
  procedure: string;
  timeframe: string;
  medicalSummary: string;
}): Promise<QuoteRecord> {
  const id = randomUUID();
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const reference = makeReference();
    try {
      const rows = await sql<QuoteRecord>(
        `insert into quote_requests (
           id, reference, user_id, full_name, country, email, phone,
           specialty, procedure, timeframe, medical_summary, status
         ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,'Received')
         returning *`,
        [
          id,
          reference,
          input.userId,
          input.fullName,
          input.country,
          input.email,
          input.phone,
          input.specialty,
          input.procedure || null,
          input.timeframe,
          input.medicalSummary,
        ],
      );
      return rows[0];
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (!message.toLowerCase().includes("unique") && !message.toLowerCase().includes("duplicate")) {
        throw error;
      }
    }
  }
  throw new Error("Could not allocate a tracking reference.");
}

export async function listAllQuotes(): Promise<QuoteRecord[]> {
  return sql<QuoteRecord>(`select * from quote_requests order by created_at desc`);
}

export async function getQuoteById(quoteId: string): Promise<QuoteRecord | null> {
  const rows = await sql<QuoteRecord>(`select * from quote_requests where id = $1`, [quoteId]);
  return rows[0] ?? null;
}

export async function updateQuoteStatus(quoteId: string, status: QuoteStatus): Promise<QuoteRecord | null> {
  const rows = await sql<QuoteRecord>(
    `update quote_requests set status = $2, updated_at = now() where id = $1 returning *`,
    [quoteId, status],
  );
  return rows[0] ?? null;
}

export async function listQuotesForUser(userId: string): Promise<QuoteRecord[]> {
  return sql<QuoteRecord>(
    `select * from quote_requests where user_id = $1 order by created_at desc`,
    [userId],
  );
}

export async function getQuoteForUser(quoteId: string, userId: string): Promise<QuoteRecord | null> {
  const rows = await sql<QuoteRecord>(
    `select * from quote_requests where id = $1 and user_id = $2`,
    [quoteId, userId],
  );
  return rows[0] ?? null;
}

export async function listNotes(quoteId: string): Promise<QuoteNote[]> {
  return sql<QuoteNote>(
    `select id, quote_id, body, created_at from quote_notes where quote_id = $1 order by created_at asc`,
    [quoteId],
  );
}

export async function addNote(quoteId: string, userId: string, body: string): Promise<QuoteNote> {
  const id = randomUUID();
  const rows = await sql<QuoteNote>(
    `insert into quote_notes (id, quote_id, user_id, body) values ($1, $2, $3, $4)
     returning id, quote_id, body, created_at`,
    [id, quoteId, userId, body],
  );
  await sql(`update quote_requests set updated_at = now() where id = $1 and user_id = $2`, [
    quoteId,
    userId,
  ]);
  return rows[0];
}

export type QuoteFileMeta = {
  id: string;
  quote_id: string;
  original_name: string;
  content_type: string;
  byte_size: number;
  created_at: string;
};

export type QuoteFileRecord = QuoteFileMeta & {
  content: Buffer | Uint8Array;
};

export async function saveQuoteFiles(
  quoteId: string,
  files: { name: string; type: string; bytes: Buffer }[],
): Promise<void> {
  for (const file of files) {
    await sql(
      `insert into quote_files (id, quote_id, original_name, content_type, byte_size, content)
       values ($1, $2, $3, $4, $5, $6)`,
      [randomUUID(), quoteId, file.name, file.type, file.bytes.length, file.bytes],
    );
  }
}

export async function listQuoteFiles(quoteId: string): Promise<QuoteFileMeta[]> {
  return sql<QuoteFileMeta>(
    `select id, quote_id, original_name, content_type, byte_size, created_at
     from quote_files where quote_id = $1 order by created_at asc`,
    [quoteId],
  );
}

export async function getQuoteFile(fileId: string): Promise<QuoteFileRecord | null> {
  const rows = await sql<QuoteFileRecord>(
    `select id, quote_id, original_name, content_type, byte_size, created_at, content
     from quote_files where id = $1`,
    [fileId],
  );
  return rows[0] ?? null;
}

export async function deleteQuote(quoteId: string): Promise<void> {
  await sql(`delete from quote_requests where id = $1`, [quoteId]);
}

export async function claimQuotesForUser(userId: string, email: string, quoteIds: string[]): Promise<void> {
  for (const quoteId of quoteIds.slice(0, 10)) {
    await sql(
      `update quote_requests
       set user_id = $1, updated_at = now()
       where id = $2 and user_id is null and email = $3`,
      [userId, quoteId, email],
    );
  }
}
