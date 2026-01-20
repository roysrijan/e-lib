"use client";

import { setCookie, getCookie, deleteCookie, getAllCookies } from "@/lib/cookies";
import { useState } from "react";

export default function CookieManager() {
  const [cookieName, setCookieName] = useState("");
  const [cookieValue, setCookieValue] = useState("");
  const [cookies, setCookies] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  const handleSetCookie = () => {
    if (!cookieName || !cookieValue) {
      setMessage("Please enter both name and value");
      return;
    }

    try {
      // Option 1: Set cookie directly on client
      setCookie(cookieName, cookieValue, {
        maxAge: 7 * 24 * 60 * 60, // 7 days
        path: "/",
      });

      // Option 2: Also set via server endpoint to ensure it's set on server
      fetch("/api/auth/set-cookie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cookieName,
          cookieValue,
          maxAge: 7 * 24 * 60 * 60,
        }),
      });

      setMessage(`Cookie "${cookieName}" set successfully`);
      setCookieName("");
      setCookieValue("");
      refreshCookies();
    } catch (error) {
      setMessage(`Error: ${error}`);
    }
  };

  const handleGetCookie = () => {
    if (!cookieName) {
      setMessage("Please enter cookie name");
      return;
    }

    const value = getCookie(cookieName);
    setMessage(value ? `${cookieName}: ${value}` : `Cookie "${cookieName}" not found`);
  };

  const handleDeleteCookie = () => {
    if (!cookieName) {
      setMessage("Please enter cookie name");
      return;
    }

    try {
      deleteCookie(cookieName);
      
      // Also delete on server
      fetch("/api/auth/delete-cookie", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cookieName }),
      });

      setMessage(`Cookie "${cookieName}" deleted`);
      refreshCookies();
    } catch (error) {
      setMessage(`Error: ${error}`);
    }
  };

  const refreshCookies = () => {
    const allCookies = getAllCookies();
    setCookies(allCookies);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md max-w-md">
      <h2 className="text-2xl font-bold mb-4">Cookie Manager</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Cookie Name:</label>
          <input
            type="text"
            value={cookieName}
            onChange={(e) => setCookieName(e.target.value)}
            placeholder="e.g., sessionToken"
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Cookie Value:</label>
          <input
            type="text"
            value={cookieValue}
            onChange={(e) => setCookieValue(e.target.value)}
            placeholder="e.g., abc123xyz789"
            className="w-full px-3 py-2 border rounded-md"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSetCookie}
            className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
          >
            Set Cookie
          </button>
          <button
            onClick={handleGetCookie}
            className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
          >
            Get Cookie
          </button>
          <button
            onClick={handleDeleteCookie}
            className="flex-1 bg-red-600 text-white py-2 rounded-md hover:bg-red-700"
          >
            Delete Cookie
          </button>
        </div>

        <button
          onClick={refreshCookies}
          className="w-full bg-gray-600 text-white py-2 rounded-md hover:bg-gray-700"
        >
          Refresh All Cookies
        </button>

        {message && (
          <div className="p-3 bg-yellow-100 border border-yellow-400 rounded-md text-sm">
            {message}
          </div>
        )}

        <div>
          <h3 className="font-semibold mb-2">Current Cookies:</h3>
          <div className="bg-gray-50 p-3 rounded-md max-h-48 overflow-y-auto text-sm">
            {Object.keys(cookies).length === 0 ? (
              <p className="text-gray-500">No cookies set</p>
            ) : (
              <pre className="whitespace-pre-wrap break-words">
                {JSON.stringify(cookies, null, 2)}
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
