// client component: app/upload/page.tsx (when using Next.js proxy)
"use client";

import React, { useState } from "react";

export default function UploadPageProxy() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState("");
    const [respText, setRespText] = useState("");
    const [error, setError] = useState<string | null>(null);

    async function handleUpload(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setRespText("");
        setStatus("");

        if (!file) {
            setError("Please choose a PDF file first.");
            return;
        }

        const form = new FormData();
        form.append("file", file, file.name);
        setStatus("Uploading to /api/doc...");

        try {
            const res = await fetch("http://18.205.162.89:8010/api/doc", {
                method: "POST",
                body: form,
            });
            const text = await res.text();
            if (!res.ok) {
                setStatus("Upload failed");
                setError(text || `Upload failed: ${res.status}`);
            } else {
                setStatus("Upload succeeded");
                setRespText(text || "Server responded OK");
            }
        } catch (err: any) {
            setStatus("Upload error");
            setError(String(err?.message ?? err));
        }
    }

    return (
        <div style={{ padding: 20 }}>
            <h3>Upload (via Next.js proxy /api/doc)</h3>
            <form onSubmit={handleUpload}>
                <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
                <button type="submit">Upload</button>
            </form>

            <div>
                <strong>Status:</strong> {status}
            </div>
            {error && <div style={{ color: "crimson" }}>{error}</div>}
            {respText && (
                <pre style={{ whiteSpace: "pre-wrap" }}>{respText}</pre>
            )}
        </div>
    );
}
