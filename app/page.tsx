// // app/library.tsx
//
// import Sidebar from "../components/sidebar";
//
// export default function Library() {
//   return (
//     <div className="flex">
//       <Sidebar />
//
//       <div className="flex-1 p-10">
//         <h1 className="text-4xl font-bold mb-6">Welcome to the E-Library</h1>
//
//         <p className="text-lg text-gray-600">
//           Upload, manage and view documents easily.
//         </p>
//       </div>
//     </div>
//
//   );
// }



// app/library.tsx (or app/library/page.tsx)
"use client";

import React from "react";
import Sidebar from "../components/sidebar";
import { motion } from "framer-motion";
import {
    Search,
    Plus,
    FileText,
    Clock,
    Star,
    MoreVertical,
    FolderOpen
} from "lucide-react";
import Link from "next/link";

// Mock data to make the UI look populated
const RECENT_FILES = [
    { id: 1, name: "Project_Proposal_v2.pdf", size: "2.4 MB", date: "2 mins ago", type: "PDF" },
    { id: 2, name: "Financial_Report_Q3.pdf", size: "1.1 MB", date: "2 hours ago", type: "PDF" },
    { id: 3, name: "Meeting_Notes_Oct.docx", size: "850 KB", date: "Yesterday", type: "DOC" },
    { id: 4, name: "System_Architecture.png", size: "4.2 MB", date: "3 days ago", type: "IMG" },
];

export default function Library() {
    return (
        <div className="flex h-screen bg-gray-50 font-sans text-slate-800 overflow-hidden">
            {/* Sidebar - Assuming fixed width in your component */}
            <Sidebar />

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">

                {/* Top Navigation / Header */}
                <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 z-10 shrink-0">
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
                        E-Library
                    </h1>

                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search documents..."
                                className="pl-10 pr-4 py-2 w-64 bg-gray-100 border-transparent focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-full text-sm transition-all outline-none"
                            />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold border border-indigo-200">
                            JD
                        </div>
                    </div>
                </header>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="max-w-6xl mx-auto space-y-8"
                    >

                        {/* Hero / Welcome Section */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-900">Welcome back, John</h2>
                                <p className="text-slate-500 mt-1">Manage your documents and track your reading progress.</p>
                            </div>
                            <Link href="/upload">
                                <button className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all active:scale-95">
                                    <Plus className="w-5 h-5" />
                                    <span>Upload New</span>
                                </button>
                            </Link>
                        </div>

                        {/* Statistics Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard
                                icon={<FolderOpen className="w-6 h-6 text-blue-600" />}
                                bg="bg-blue-50"
                                label="Total Documents"
                                value="1,248"
                            />
                            <StatCard
                                icon={<Star className="w-6 h-6 text-yellow-600" />}
                                bg="bg-yellow-50"
                                label="Favorites"
                                value="34"
                            />
                            <StatCard
                                icon={<Clock className="w-6 h-6 text-emerald-600" />}
                                bg="bg-emerald-50"
                                label="Recent Activity"
                                value="12 Files"
                            />
                        </div>

                        {/* Recent Files Table */}
                        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                                <h3 className="font-semibold text-lg">Recent Documents</h3>
                                <button className="text-indigo-600 text-sm font-medium hover:underline">View All</button>
                            </div>
                            <div className="divide-y divide-gray-100">
                                {RECENT_FILES.map((file, index) => (
                                    <motion.div
                                        key={file.id}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="group px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center">
                                                <FileText className="w-5 h-5 text-indigo-600" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-900 group-hover:text-indigo-700 transition-colors">{file.name}</p>
                                                <p className="text-xs text-slate-500">{file.size} • {file.date}</p>
                                            </div>
                                        </div>
                                        <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full">
                                            <MoreVertical className="w-5 h-5" />
                                        </button>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                    </motion.div>
                </div>
            </main>
        </div>
    );
}

// Simple Helper Component for Stats
function StatCard({ icon, label, value, bg }: { icon: React.ReactNode, label: string, value: string, bg: string }) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                {icon}
            </div>
            <div>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
                <p className="text-2xl font-bold text-slate-900">{value}</p>
            </div>
        </div>
    );
}