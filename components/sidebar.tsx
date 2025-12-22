// components/sidebar.tsx

"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-6 space-y-6">
      <h1 className="text-3xl font-bold">E-Library</h1>

      <nav className="flex flex-col space-y-4">
        <Link href="/" className="hover:text-blue-400">Library Home</Link>
        <Link href="/upload" className="hover:text-blue-400">Upload Document</Link>
        <Link href="/view" className="hover:text-blue-400">View Documents</Link>
      </nav>
    </div>
  );
}
