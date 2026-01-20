// Enhanced server route handler for /api/doc with cookie support
import axios from "axios";
import { NextRequest, NextResponse } from "next/server";
import { getAllCookiesFromRequest, getCookieFromRequest } from "@/lib/serverCookies";

const INGEST_URL =
  process.env.NEXT_PUBLIC_INGEST_UPLOAD_URL?.trim() ||
  "https://0yyp4eht2b.execute-api.ap-south-1.amazonaws.com/dev/query"; // http://ec2-18-205-162-89.compute-1.amazonaws.com:8020/upload";

export async function POST(req: NextRequest) {
  try {
    // Get formData from request
    const formData = await req.formData();

    // Get all cookies from incoming request
    const cookies = await getAllCookiesFromRequest();
    console.log("Available cookies:", Object.keys(cookies));

    // Build cookie header string
    const cookieHeader = Object.entries(cookies)
      .map(([key, value]) => `${key}=${value}`)
      .join("; ");

    // Forward request to ingest service with cookies
    const forwarded = await axios.post(INGEST_URL, {query: "srijan"}, {
      headers: {
        "Content-Type": "multipart/form-data",
        ...(cookieHeader && { Cookie: cookieHeader }),
      },
      withCredentials: true,
    });

    const response = new NextResponse(forwarded.data, {
      status: forwarded.status,
      statusText: forwarded.statusText,
    });

    // If ingest service sent set-cookie headers, preserve them
    if (forwarded.headers["set-cookie"]) {
      response.headers.append("Set-Cookie", forwarded.headers["set-cookie"].toString());
    }

    return response;
  } catch (err: any) {
    console.error("Error in POST /api/doc:", err);
    return NextResponse.json(
      { error: String(err?.message ?? err) },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { error: "Method Not Allowed" },
    { status: 405 }
  );
}
