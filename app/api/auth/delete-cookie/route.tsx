// API endpoint to delete cookies
import { deleteCookieOnResponse } from "@/lib/serverCookies";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { cookieName } = body;

    if (!cookieName) {
      return NextResponse.json(
        { error: "cookieName is required" },
        { status: 400 }
      );
    }

    // Delete cookie on the server response
    await deleteCookieOnResponse(cookieName);

    return NextResponse.json(
      { success: true, message: "Cookie deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting cookie:", error);
    return NextResponse.json(
      { error: "Failed to delete cookie" },
      { status: 500 }
    );
  }
}
