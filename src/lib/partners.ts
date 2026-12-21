import { randomBytes, randomUUID } from "node:crypto";
import { sql } from "./db";

export type PartnerInquiry = {
  id: string;
  reference: string;
  full_name: string;
  organisation: string;
  country: string;
  email: string;
  phone: string;
  message: string;
  created_at: string;
};

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function makeReference(): string {
  const bytes = randomBytes(6);
  let out = "";
  for (const byte of bytes) out += ALPHABET[byte % ALPHABET.length];
  return `NIYYAH-P${out}`;
}

export async function createPartnerInquiry(input: {
  fullName: string;
  organisation: string;
  country: string;
  email: string;
  phone: string;
  message: string;
}): Promise<PartnerInquiry> {
  const id = randomUUID();
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const reference = makeReference();
    try {
      const rows = await sql<PartnerInquiry>(
        `insert into partner_inquiries (
           id, reference, full_name, organisation, country, email, phone, message
         ) values ($1,$2,$3,$4,$5,$6,$7,$8)
         returning *`,
        [id, reference, input.fullName, input.organisation, input.country, input.email, input.phone, input.message],
      );
      return rows[0];
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      if (!message.toLowerCase().includes("unique") && !message.toLowerCase().includes("duplicate")) {
        throw error;
      }
    }
  }
  throw new Error("Could not create a partner inquiry reference.");
}

export async function listPartnerInquiries(): Promise<PartnerInquiry[]> {
  return sql<PartnerInquiry>(`select * from partner_inquiries order by created_at desc`);
}
