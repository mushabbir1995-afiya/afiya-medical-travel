import { randomBytes, randomUUID } from "node:crypto";
import { sql } from "./db";

export type ConsultRequest = {
  id: string;
  reference: string;
  full_name: string;
  country: string;
  email: string;
  phone: string;
  request_type: string;
  specialty: string;
  language: string | null;
  note: string;
  created_at: string;
};

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeReference(): string {
  const bytes = randomBytes(6);
  let out = "";
  for (const byte of bytes) out += ALPHABET[byte % ALPHABET.length];
  return `NIYYAH-C${out}`;
}

export async function createConsultRequest(input: {
  fullName: string;
  country: string;
  email: string;
  phone: string;
  requestType: string;
  specialty: string;
  language: string;
  note: string;
}): Promise<ConsultRequest> {
  const id = randomUUID();
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const reference = makeReference();
    try {
      const rows = await sql<ConsultRequest>(
        `insert into consult_requests (
           id, reference, full_name, country, email, phone, request_type, specialty, language, note
         ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
         returning *`,
        [
          id,
          reference,
          input.fullName,
          input.country,
          input.email,
          input.phone,
          input.requestType,
          input.specialty,
          input.language || null,
          input.note,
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
  throw new Error("Could not create a consultation request reference.");
}

export async function listConsultRequests(): Promise<ConsultRequest[]> {
  return sql<ConsultRequest>(`select * from consult_requests order by created_at desc`);
}
