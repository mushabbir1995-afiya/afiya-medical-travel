import { REPORT_MAX_BYTES, REPORT_MAX_FILES } from "@/lib/report-limits";

export { REPORT_ACCEPT, REPORT_MAX_BYTES, REPORT_MAX_FILES } from "@/lib/report-limits";

const ALLOWED = new Set(["application/pdf", "image/jpeg", "image/png", "image/webp"]);

export type CheckedReport = {
  name: string;
  type: string;
  bytes: Buffer;
};

function startsWith(bytes: Buffer, signature: number[]): boolean {
  return signature.every((value, index) => bytes[index] === value);
}

export function sniffReportType(bytes: Buffer): string | null {
  if (bytes.length >= 5 && bytes.subarray(0, 5).toString("latin1") === "%PDF-") return "application/pdf";
  if (bytes.length >= 3 && startsWith(bytes, [0xff, 0xd8, 0xff])) return "image/jpeg";
  if (bytes.length >= 8 && startsWith(bytes, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (
    bytes.length >= 12 &&
    bytes.subarray(0, 4).toString("latin1") === "RIFF" &&
    bytes.subarray(8, 12).toString("latin1") === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

export function cleanReportName(name: string): string {
  const base = name.split(/[/\\]/).pop() ?? "report";
  const cleaned = base.replace(/[^\w.\- ()]/g, "").trim().slice(0, 120);
  return cleaned || "report";
}

export function looksLikePassportName(name: string): boolean {
  return /passport|passeport/i.test(name);
}

export async function readReportFiles(files: File[]): Promise<{ files: CheckedReport[]; error?: string }> {
  const chosen = files.filter((file) => file.size > 0);
  if (chosen.length > REPORT_MAX_FILES) {
    return { files: [], error: `Please attach no more than ${REPORT_MAX_FILES} report files.` };
  }
  const total = chosen.reduce((sum, file) => sum + file.size, 0);
  if (total > REPORT_MAX_BYTES) {
    return { files: [], error: "Please keep the attached reports to 4 MB in total." };
  }

  const checked: CheckedReport[] = [];
  for (const file of chosen) {
    const name = cleanReportName(file.name);
    if (looksLikePassportName(file.name)) {
      return { files: [], error: "Please do not attach passport scans. Send medical reports only." };
    }
    if (file.size > REPORT_MAX_BYTES) {
      return { files: [], error: "Each report must be 4 MB or smaller, and all reports together must stay within 4 MB." };
    }
    const bytes = Buffer.from(await file.arrayBuffer());
    const type = sniffReportType(bytes);
    if (!type || !ALLOWED.has(type)) {
      return { files: [], error: "Please attach PDF, JPG, PNG, or WebP reports only." };
    }
    checked.push({ name, type, bytes });
  }
  return { files: checked };
}
