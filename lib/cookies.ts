// Client-side cookie utilities
export const setCookie = (name: string, value: string, options?: { maxAge?: number; path?: string; domain?: string }) => {
  let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

  if (options?.maxAge) {
    cookieString += `; Max-Age=${options.maxAge}`;
  }

  if (options?.path) {
    cookieString += `; Path=${options.path}`;
  }

  if (options?.domain) {
    cookieString += `; Domain=${options.domain}`;
  }

  // Always set Secure and SameSite in production
  if (typeof window !== "undefined" && window.location.protocol === "https:") {
    cookieString += "; Secure; SameSite=Lax";
  }

  if (typeof document !== "undefined") {
    document.cookie = cookieString;
  }
};

export const getCookie = (name: string): string | null => {
  if (typeof document === "undefined") return null;

  const nameEQ = encodeURIComponent(name) + "=";
  const cookies = document.cookie.split(";");

  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.startsWith(nameEQ)) {
      return decodeURIComponent(cookie.substring(nameEQ.length));
    }
  }

  return null;
};

export const deleteCookie = (name: string) => {
  setCookie(name, "", { maxAge: -1, path: "/" });
};

export const getAllCookies = (): Record<string, string> => {
  if (typeof document === "undefined") return {};

  const cookies: Record<string, string> = {};
  const cookieList = document.cookie.split(";");

  for (let cookie of cookieList) {
    cookie = cookie.trim();
    const [name, value] = cookie.split("=");
    if (name && value) {
      cookies[decodeURIComponent(name)] = decodeURIComponent(value);
    }
  }

  return cookies;
};
