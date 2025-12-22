"use client";

import Sidebar from "../../components/sidebar";
import { useEffect, useState } from "react";

export default function ViewDocs() {
  const [docs, setDocs] = useState<any[]>([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("docs") || "[]");
    setDocs(stored);
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-4">Uploaded Documents</h1>

        {docs.length === 0 ? (
          <p className="text-gray-500">No documents uploaded yet.</p>
        ) : (
          <div className="space-y-4">
            {docs.map((doc, index) => (
              <div
                key={index}
                className="p-4 border rounded-lg shadow-sm bg-white flex justify-between"
              >
                <div>
                  <p className="font-semibold">{doc.name}</p>
                  <p className="text-sm text-gray-600">{doc.type}</p>
                  <p className="text-sm text-gray-400">
                    Uploaded: {new Date(doc.uploadedAt).toLocaleString()}
                  </p>
                </div>

                <button className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700">
                  Open
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
