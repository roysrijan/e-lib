// API endpoint to set cookies from client
import { setCookieOnResponse } from "@/lib/serverCookies";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cookieName, cookieValue, maxAge = 7 * 24 * 60 * 60 } = body;

    if (!cookieName || !cookieValue) {
      return NextResponse.json(
        { error: "cookieName and cookieValue are required" },
        { status: 400 }
      );
    }

    // Set cookie on the server response
    await setCookieOnResponse(cookieName, cookieValue, {
      maxAge,
      path: "/",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });

    return NextResponse.json(
      { success: true, message: "Cookie set successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error setting cookie:", error);
    return NextResponse.json(
      { error: "Failed to set cookie" },
      { status: 500 }
    );
  }
}
