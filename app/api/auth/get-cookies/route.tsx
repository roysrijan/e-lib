// API endpoint to retrieve cookies
import { getAllCookiesFromRequest, getCookieFromRequest } from "@/lib/serverCookies";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    // Get specific cookie by name from query parameter
    const cookieName = req.nextUrl.searchParams.get("name");

    if (cookieName) {
      const cookieValue = await getCookieFromRequest(cookieName);
      return NextResponse.json(
        { name: cookieName, value: cookieValue || null },
        { status: 200 }
      );
    }

    // Get all cookies
    const allCookies = await getAllCookiesFromRequest();
    return NextResponse.json(
      { cookies: allCookies },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error retrieving cookies:", error);
    return NextResponse.json(
      { error: "Failed to retrieve cookies" },
      { status: 500 }
    );
  }
}
