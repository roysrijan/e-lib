
// Server route handler for /api/doc
import { NextRequest } from "next/server";

const INGEST_URL =
  process.env.NEXT_PUBLIC_INGEST_UPLOAD_URL?.trim() || "http://18.205.162.89:8010/upload";

export async function POST(req: NextRequest) {
  try {
    // Forward the incoming request body to the ingest service.
    // Preserve headers so multipart boundaries remain intact.
    const forwarded = await fetch(INGEST_URL, {
      method: "POST",
      headers: Object.fromEntries(req.headers),
      body: await req.arrayBuffer(),
    });

    const text = await forwarded.text();
    return new Response(text, { status: forwarded.status });
  } catch (err: any) {
    return new Response(String(err?.message ?? err), { status: 500 });
  }
}

export async function GET() {
  return new Response("Method Not Allowed", { status: 405 });
}
