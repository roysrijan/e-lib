// // app/upload/page.tsx
// "use client";
//
// import React, { useState } from "react";
//
// /**
//  * Direct upload to ingest server.
//  * Set NEXT_PUBLIC_INGEST_UPLOAD_URL to e.g. "http://localhost:8020/upload"
//  * If not set, defaults to "/upload" (only use that if you actually proxy in front).
//  */
// const UPLOAD_URL =
//     process.env.NEXT_PUBLIC_INGEST_UPLOAD_URL?.trim() || "http://localhost:8020/upload";
//
// export default function UploadPage() {
//     const [file, setFile] = useState<File | null>(null);
//     const [status, setStatus] = useState<string>("");
//     const [serverResp, setServerResp] = useState<string>("");
//     const [error, setError] = useState<string | null>(null);
//     const [uploading, setUploading] = useState(false);
//
//     async function handleUpload(e: React.FormEvent) {
//         e.preventDefault();
//         setError(null);
//         setServerResp("");
//         setStatus("");
//
//         if (!file) {
//             setError("Please choose a PDF file first.");
//             return;
//         }
//         if (file.type !== "application/pdf") {
//             setError("Only PDF files are allowed.");
//             return;
//         }
//
//         setUploading(true);
//         setStatus("Uploading...");
//
//         try {
//             const form = new FormData();
//             form.append("file", file, file.name);
//
//             // POST directly to ingest server
//             const res = await fetch(UPLOAD_URL, {
//                 method: "POST",
//                 body: form,
//             });
//
//             // Read text body (works even if server returns empty / plain text)
//             const text = await res.text();
//
//             if (!res.ok) {
//                 setStatus("Upload failed");
//                 setError(
//                     text ||
//                     `Upload failed: ${res.status} ${res.statusText} (no response body)`
//                 );
//             } else {
//                 setStatus("Upload succeeded");
//                 setServerResp(text || "No response body (server responded OK)");
//             }
//         } catch (err: any) {
//             setError(String(err?.message ?? err));
//             setStatus("Upload error");
//         } finally {
//             setUploading(false);
//         }
//     }
//
//     return (
//         <div style={{ padding: 20, maxWidth: 800 }}>
//             <h2>Upload PDF (sends directly to ingest service)</h2>
//
//             <form onSubmit={handleUpload}>
//                 <input
//                     type="file"
//                     accept="application/pdf"
//                     onChange={(e) => setFile(e.target.files?.[0] ?? null)}
//                 />
//                 <button type="submit" disabled={uploading} style={{ marginLeft: 8 }}>
//                     {uploading ? "Uploading..." : "Upload PDF"}
//                 </button>
//             </form>
//
//             <div style={{ marginTop: 12 }}>
//                 <strong>Status:</strong> {status}
//             </div>
//
//             {error && (
//                 <div style={{ marginTop: 8, color: "crimson" }}>
//                     <strong>Error:</strong> {error}
//                 </div>
//             )}
//
//             {serverResp && (
//                 <div style={{ marginTop: 12 }}>
//                     <strong>Server response (raw text):</strong>
//                     <pre style={{ whiteSpace: "pre-wrap" }}>{serverResp}</pre>
//                 </div>
//             )}
//         </div>
//     );
// }
"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    UploadCloud,
    FileText,
    X,
    CheckCircle2,
    AlertCircle,
    Loader2,
    Server
} from "lucide-react";

/**
 * Direct upload to ingest server.
 * Set NEXT_PUBLIC_INGEST_UPLOAD_URL to e.g. "http://localhost:8020/upload"
 * If not set, defaults to "/upload" (only use that if you actually proxy in front).
 */
const UPLOAD_URL =
    process.env.NEXT_PUBLIC_INGEST_UPLOAD_URL?.trim() || "/api/doc";

export default function UploadPage() {
    const [file, setFile] = useState<File | null>(null);
    const [status, setStatus] = useState<string>("");
    const [serverResp, setServerResp] = useState<string>("");
    const [error, setError] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const [isDragActive, setIsDragActive] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    async function handleUpload(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setServerResp("");
        setStatus("");

        if (!file) {
            setError("Please choose a PDF file first.");
            return;
        }
        if (file.type !== "application/pdf") {
            setError("Only PDF files are allowed.");
            return;
        }

        setUploading(true);
        setStatus("Uploading...");

        try {
            const form = new FormData();
            form.append("file", file, file.name);
            form.append("user_id", "srijan");  // add user_id

            // POST directly to ingest server
            const res = await fetch(UPLOAD_URL, {
                method: "POST",
                body: form,
            });

            // Read text body (works even if server returns empty / plain text)
            const text = await res.text();

            if (!res.ok) {
                setStatus("Upload failed");
                setError(
                    text ||
                    `Upload failed: ${res.status} ${res.statusText} (no response body)`
                );
            } else {
                setStatus("Upload succeeded");
                setServerResp(text || "No response body (server responded OK)");
            }
        } catch (err: any) {
            setError(String(err?.message ?? err));
            setStatus("Upload error");
        } finally {
            setUploading(false);
        }
    }

    // UI Helper: Handle Drag Events
    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setIsDragActive(true);
        } else if (e.type === "dragleave") {
            setIsDragActive(false);
        }
    };

    // UI Helper: Handle Drop
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            setFile(e.dataTransfer.files[0]);
        }
    };

    // UI Helper: Clear file
    const clearFile = () => {
        setFile(null);
        setError(null);
        setServerResp("");
        setStatus("");
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-8 font-sans text-slate-800">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-8 text-white">
                    <h2 className="text-3xl font-bold tracking-tight">Ingest Service</h2>
                    <p className="text-indigo-100 mt-2 opacity-90">
                        Upload your PDF directly to the ingestion pipeline.
                    </p>
                </div>

                <div className="p-8">
                    <form onSubmit={handleUpload} className="space-y-6">

                        {/* Drag and Drop Zone */}
                        <div
                            className={`relative group border-2 border-dashed rounded-xl p-10 transition-all duration-300 ease-in-out flex flex-col items-center justify-center text-center cursor-pointer
                                ${isDragActive
                                ? "border-indigo-500 bg-indigo-50/50 scale-[1.01]"
                                : "border-gray-300 hover:border-indigo-400 hover:bg-gray-50"
                            }
                                ${file ? "hidden" : "block"}
                            `}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                            onClick={() => inputRef.current?.click()}
                        >
                            <input
                                ref={inputRef}
                                type="file"
                                accept="application/pdf"
                                className="hidden"
                                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                            />

                            <div className="bg-indigo-100 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                                <UploadCloud className="w-8 h-8 text-indigo-600" />
                            </div>
                            <p className="text-lg font-medium text-gray-700">
                                <span className="text-indigo-600">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-sm text-gray-500 mt-1">PDF files only (max 10MB)</p>
                        </div>

                        {/* File Selected State */}
                        <AnimatePresence>
                            {file && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="flex items-center justify-between p-4 bg-indigo-50 border border-indigo-100 rounded-xl"
                                >
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-white p-2 rounded-lg shadow-sm">
                                            <FileText className="w-6 h-6 text-indigo-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-800 truncate max-w-[200px] sm:max-w-[300px]">
                                                {file.name}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {(file.size / 1024 / 1024).toFixed(2)} MB
                                            </p>
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={clearFile}
                                        disabled={uploading}
                                        className="p-2 hover:bg-indigo-100 rounded-full text-gray-500 hover:text-red-500 transition-colors"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Action Button */}
                        <button
                            type="submit"
                            disabled={!file || uploading}
                            className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center space-x-2 transition-all shadow-md
                                ${!file || uploading
                                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg active:scale-[0.99]"
                            }
                            `}
                        >
                            {uploading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Processing...</span>
                                </>
                            ) : (
                                <span>Upload PDF</span>
                            )}
                        </button>
                    </form>

                    {/* Status & Error Messages */}
                    <AnimatePresence mode="wait">
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-6 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-700"
                            >
                                <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <div>
                                    <strong className="block font-semibold">Upload Failed</strong>
                                    <span className="text-sm opacity-90">{error}</span>
                                </div>
                            </motion.div>
                        )}

                        {status === "Upload succeeded" && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-6 p-4 bg-green-50 border border-green-100 rounded-xl flex items-start gap-3 text-green-700"
                            >
                                <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" />
                                <div>
                                    <strong className="block font-semibold">Success</strong>
                                    <span className="text-sm opacity-90">File uploaded to ingest server.</span>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Server Response Terminal */}
                    <AnimatePresence>
                        {serverResp && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="mt-8"
                            >
                                <div className="flex items-center gap-2 mb-2 text-gray-500">
                                    <Server className="w-4 h-4" />
                                    <span className="text-xs font-semibold uppercase tracking-wider">Server Response</span>
                                </div>
                                <div className="bg-slate-900 rounded-xl overflow-hidden shadow-inner border border-slate-800">
                                    <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-800/50 border-b border-slate-700">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                                    </div>
                                    <pre className="p-4 text-emerald-400 font-mono text-sm overflow-x-auto whitespace-pre-wrap max-h-60 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
                                        {serverResp}
                                    </pre>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
}