// Server-side cookie utilities
import { cookies } from "next/headers";

export async function getCookieFromRequest(name: string): Promise<string | undefined> {
  const cookieStore = await cookies();
  const cookie = cookieStore.get(name);
  return cookie?.value;
}

export async function getAllCookiesFromRequest(): Promise<Record<string, string>> {
  const cookieStore = await cookies();
  const allCookies: Record<string, string> = {};

  cookieStore.getAll().forEach((cookie) => {
    allCookies[cookie.name] = cookie.value;
  });

  return allCookies;
}

export async function setCookieOnResponse(
  name: string,
  value: string,
  options?: { maxAge?: number; path?: string; domain?: string; secure?: boolean; sameSite?: "strict" | "lax" | "none" }
) {
  const cookieStore = await cookies();
  cookieStore.set(name, value, {
    path: options?.path || "/",
    maxAge: options?.maxAge || 7 * 24 * 60 * 60, // 7 days default
    domain: options?.domain,
    secure: options?.secure !== false, // true by default
    sameSite: options?.sameSite || "lax",
  });
}

export async function deleteCookieOnResponse(name: string) {
  const cookieStore = await cookies();
  cookieStore.delete(name);
}
