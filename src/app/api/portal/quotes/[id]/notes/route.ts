import { getSessionUserFromRequest } from "@/lib/auth";
import { addNote, getQuoteForUser } from "@/lib/quotes";
import {
  assertSameOrigin,
  cleanMultiline,
  honeypotFilled,
  jsonError,
  rejectsFileUpload,
} from "@/lib/security";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const blocked = assertSameOrigin(request);
  if (blocked) return blocked;
  const upload = rejectsFileUpload(request);
  if (upload) return upload;

  const user = await getSessionUserFromRequest(request);
  if (!user) return jsonError("Please sign in to add a note.", 401);

  const { id } = await context.params;
  const quote = await getQuoteForUser(id, user.id);
  if (!quote) return jsonError("Request not found.", 404);

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return jsonError("Please send the note again.", 400);
  }

  if (honeypotFilled(body)) {
    return Response.json({ ok: true }, { headers: { "cache-control": "private, no-store" } });
  }

  const note = cleanMultiline(body.body, 2000);
  if (note.length < 4) return jsonError("Please write a short note or question.", 400);

  const saved = await addNote(quote.id, user.id, note);
  return Response.json({ ok: true, note: saved }, { headers: { "cache-control": "private, no-store" } });
}
