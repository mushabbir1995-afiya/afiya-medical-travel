import { isAdminRequest } from "@/lib/admin";
import { getQuoteFile } from "@/lib/quotes";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminRequest(request))) {
    return Response.json({ error: "Please sign in as the site owner." }, { status: 401 });
  }
  const { id } = await params;
  const file = await getQuoteFile(id);
  if (!file) return Response.json({ error: "File not found." }, { status: 404 });

  const bytes = Buffer.isBuffer(file.content) ? new Uint8Array(file.content) : new Uint8Array(file.content);
  const filename = file.original_name.replace(/"/g, "");
  return new Response(bytes, {
    headers: {
      "content-type": file.content_type,
      "content-length": String(bytes.length),
      "content-disposition": `attachment; filename="${filename}"`,
      "cache-control": "private, no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
