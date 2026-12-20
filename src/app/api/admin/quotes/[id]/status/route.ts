import { isAdminRequest } from "@/lib/admin";
import { updateQuoteStatus } from "@/lib/quotes";
import {
  assertSameOrigin,
  cleanText,
  honeypotFilled,
  jsonError,
  rejectsFileUpload,
} from "@/lib/security";
import { QUOTE_STATUSES } from "@/lib/specialties";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  const upload = rejectsFileUpload(request);
  if (upload) return upload;
  if (!(await isAdminRequest(request))) return jsonError("Please sign in.", 401);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("Please send the form again.", 400);
  }
  if (honeypotFilled(body)) {
    return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
  }

  const status = cleanText(body.status, 40);
  if (!QUOTE_STATUSES.includes(status as (typeof QUOTE_STATUSES)[number])) {
    return jsonError("Please choose a valid status.", 400);
  }

  const { id } = await context.params;
  const quote = await updateQuoteStatus(id, status as (typeof QUOTE_STATUSES)[number]);
  if (!quote) return jsonError("Request not found.", 404);
  return Response.json(
    { ok: true, status: quote.status },
    { headers: { "cache-control": "private, no-store" } },
  );
}
