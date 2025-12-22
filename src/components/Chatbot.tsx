// "use client";
// import { Globe, Lightbulb, Search, ArrowUp, Paperclip } from "lucide-react";
// import { useEffect, useRef, useState } from "react";
// import TypingDots from "./TypingDots";
// import NavButtons from "./NavButtons";
// import Logo from "./Logo";

// interface Messages {
//   id: number;
//   sender: string;
//   text: string;
//   source: string;
//   sourceContent: string;
// }

// export default function ChatBox() {
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);
//   const [inputValue, setInputValue] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [messages, setMessages] = useState<Messages[]>([]);
//   const [uploadedFile, setUploadedFile] = useState<File | null>(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     const newMessage = {
//       id: messages.length + 1,
//       sender: "user",
//       text: `📄 Uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
//       source: "",
//       sourceContent: "",
//     };
//     setMessages((prev) => [...prev, newMessage]);
//     setUploadedFile(file);
//     console.log("✅ File stored:", file.name);
//   };

//   const handleSendMessage = async () => {
//     if (!inputValue.trim() && !uploadedFile) return;
//     if (loading) return;

//     const userMsgText = inputValue.trim() || (uploadedFile ? `📄 Processing: ${uploadedFile.name}` : "");
//     const userMsg = {
//       id: messages.length + 1,
//       sender: "user",
//       text: userMsgText,
//       source: "",
//       sourceContent: "",
//     };

//     setMessages((prev) => [...prev, userMsg]);
//     const queryText = inputValue.trim();
//     setInputValue("");

//     const response = await getAnswer(queryText);
//     setMessages((prev) => [...prev, response]);
//   };

//   const getAnswer = async (query: string) => {
//     setLoading(true);

//     const formData = new FormData();
//     formData.append("query", query);
//     formData.append("session_id", "web-session");

//     if (uploadedFile) {
//       formData.append("file", uploadedFile);
//       console.log("📤 Sending file + query:", uploadedFile.name);
//     } else {
//       console.log("📤 Sending TEXT ONLY:", query);
//     }

//     try {
//       const response = await fetch("/api/chat", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await response.json();
//       console.log("✅ Frontend got response:", data);

//       const obj: Messages = {
//         id: messages.length + 2,
//         sender: "assistant",
//         text: data?.answer || "⚠️ No answer in response",
//         source: "",
//         sourceContent: "",
//       };

//       // Legal source handling
//       const keywords = ["case", "tax", "citation", "law", "court"];
//       if (keywords.some((word) => query.toLowerCase().includes(word))) {
//         let source = data?.sources?.[0]?.metadata?.source || "";
//         if (source.includes("question")) {
//           source = source.replace(/\.\w+$/, ".docx");
//         }
//         obj.source = "https://lawgistics-sys.github.io/lawgistics/docs/" + source;
//         obj.sourceContent = data?.sources?.[0]?.page_content || "";
//       }

//       setLoading(false);
//       setUploadedFile(null);
//       return obj;
//     } catch (error) {
//       console.error("❌ Fetch error:", error);
//       setLoading(false);
//       return {
//         id: messages.length + 2,
//         sender: "assistant",
//         text: "❌ Network error. Please try again.",
//         source: "",
//         sourceContent: "",
//       };
//     }
//   };

//   function formatLegalText(text: string) {
//     if (!text) return null;
//     const parts = text.split(/(?=\()/g);
//     return parts.map((part, idx) => (
//       <div key={idx} className="mb-1 leading-relaxed">
//         {part.trim()}
//       </div>
//     ));
//   }

//   return (
//     <div className="w-full h-full flex flex-col justify-center items-center">
//       <div
//         className={`flex flex-col items-center w-full transition-all duration-700 ${
//           messages.length > 0
//             ? "opacity-0 -translate-y-32 pointer-events-none hidden"
//             : "opacity-100 translate-y-0"
//         }`}
//         style={{ willChange: "opacity, transform" }}
//       >
//         <Logo />
//         <NavButtons />
//       </div>

//       <div
//         className={`mb-4 overflow-y-auto space-y-2 scrollbar-thin flex-1 w-4/5 max-h-[480px] ${
//           messages.length > 0 ? "" : "hidden"
//         }`}
//       >
//         {messages.map((msg, idx) => (
//           <div
//             key={msg.id}
//             ref={idx === messages.length - 1 ? messagesEndRef : null}
//             className={`py-2 rounded pr-6 ${
//               msg.sender === "assistant" ? "text-left" : "text-right"
//             }`}
//           >
//             {formatLegalText(msg.text)}
//             {msg.source && (
//               <div className="relative group inline-block text-xs mt-1">
//                 <a
//                   href={msg.source}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="bg-gray-100 text-gray-800 font-medium px-2.5 py-0.5 rounded-full dark:bg-gray-700 dark:text-gray-300 hover:underline"
//                 >
//                   Source
//                 </a>
//                 <div className="absolute bottom-full left-1/2 transform mb-2 hidden group-hover:block bg-white text-black text-left text-xs rounded shadow-lg px-4 py-3 z-10 w-64 max-w-xs whitespace-normal break-words">
//                   <h4 className="font-semibold text-sm mb-1">{msg.source}</h4>
//                   <p className="text-xs">{msg.sourceContent}</p>
//                 </div>
//               </div>
//             )}
//           </div>
//         ))}
//         {loading && <TypingDots />}
//       </div>

//       <div className={`bg-transparent text-white rounded-xl p-6 pr-0 w-full max-w-2xl mx-auto flex flex-col h-[170px] transition-all duration-700 min-w-4/5 ${messages.length > 0 ? "opacity-100" : "opacity-100"}`}>
//         <div className="relative w-full border border-white p-6 rounded-xl text-white mt-2 pr-6 h-full items-end min-w-4/5">
//           <div className="relative">
//             <textarea
//               className="w-full h-full resize-none bg-transparent outline-none border-none focus:outline-none focus:border-none text-white mx-2 min-h-full flex flex-1"
//               placeholder="Ask Your Right...."
//               value={inputValue}
//               onChange={(e) => setInputValue(e.target.value)}
//               onKeyDown={(e) => {
//                 if (e.key === "Enter" && !e.shiftKey) {
//                   e.preventDefault();
//                   handleSendMessage();
//                 }
//               }}
//             />
//             <div className="absolute left-1/2 bottom-0 translate-x-[-50%] translate-y-15 flex space-x-2 z-10 bg-[#333333]">
//               <div className="relative group">
//                 <input
//                   type="file"
//                   id="hiddenFileInput"
//                   className="hidden"
//                   accept=".pdf"
//                   onChange={handleUpload}
//                 />
//                 <button
//                   className="shadow-lg rounded-full p-2 hover:bg-gray-400 transition"
//                   onClick={() => document.getElementById("hiddenFileInput")?.click()}
//                 >
//                   <Paperclip size={20} />
//                 </button>
//               </div>
//               <button className="shadow-lg rounded-full p-2 hover:bg-gray-400 transition">
//                 <Lightbulb size={20} />
//               </button>
//               <button className="shadow-lg rounded-full p-2 hover:bg-gray-400 transition">
//                 <Globe size={20} />
//               </button>
//               <button className="shadow-lg rounded-full p-2 hover:bg-gray-400 transition">
//                 <Search size={20} />
//               </button>
//             </div>
//             <div className="absolute right-2 bottom-0 translate-y-15 flex space-x-2">
//               <button
//                 className={`bg-white shadow-lg rounded-md p-2 hover:bg-gray-200 transition text-black ${loading ? "cursor-not-allowed opacity-50" : ""}`}
//                 onClick={handleSendMessage}
//                 disabled={loading}
//               >
//                 <ArrowUp size={20} />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

//===========================================
//UI 2
//===========================================

// "use client";

// import {
//   Globe,
//   Lightbulb,
//   Search,
//   ArrowUp,
//   Paperclip,
//   MessageCircle,
//   Bot,
// } from "lucide-react";
// import React, { useEffect, useRef, useState } from "react";

// import TypingDots from "./TypingDots";
// import NavButtons from "./NavButtons";
// import Logo from "./Logo";

// interface Message {
//   id: number;
//   sender: "user" | "assistant" | "system";
//   text: string;
//   source?: string;
//   sourceContent?: string;
// }

// export default function ChatBox() {
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);
//   const [inputValue, setInputValue] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [uploadedFile, setUploadedFile] = useState<File | null>(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     const newMessage: Message = {
//       id: messages.length + 1,
//       sender: "user",
//       text: `📄 Uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
//     };

//     setMessages((prev) => [...prev, newMessage]);
//     setUploadedFile(file);
//     console.log("✅ File stored:", file.name);
//   };

//   const handleSendMessage = async () => {
//     if (!inputValue.trim() && !uploadedFile) return;
//     if (loading) return;

//     const userMsgText =
//       inputValue.trim() ||
//       (uploadedFile ? `📄 Processing: ${uploadedFile.name}` : "");

//     const userMsg: Message = {
//       id: messages.length + 1,
//       sender: "user",
//       text: userMsgText,
//     };

//     setMessages((prev) => [...prev, userMsg]);

//     const queryText = inputValue.trim();
//     setInputValue("");

//     const response = await getAnswer(queryText);
//     setMessages((prev) => [...prev, response]);
//   };

//   const getAnswer = async (query: string): Promise<Message> => {
//     setLoading(true);

//     const formData = new FormData();
//     formData.append("query", query);
//     formData.append("session_id", "web-session");

//     if (uploadedFile) {
//       formData.append("file", uploadedFile);
//       console.log("📤 Sending file + query:", uploadedFile.name);
//     } else {
//       console.log("📤 Sending TEXT ONLY:", query);
//     }

//     try {
//       const response = await fetch("/api/chat", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await response.json();
//       console.log("✅ Frontend got response:", data);

//       const obj: Message = {
//         id: messages.length + 2,
//         sender: "assistant",
//         text: data?.answer || "⚠️ No answer in response",
//       };

//       // Legal source handling
//       const keywords = ["case", "tax", "citation", "law", "court"];
//       if (keywords.some((word) => query.toLowerCase().includes(word))) {
//         let source = data?.sources?.[0]?.metadata?.source || "";
//         if (source.includes("question")) {
//           source = source.replace(/\.\w+$/, ".docx");
//         }

//         obj.source =
//           "https://lawgistics-sys.github.io/lawgistics/docs/" + source;
//         obj.sourceContent = data?.sources?.[0]?.page_content || "";
//       }

//       setLoading(false);
//       setUploadedFile(null);
//       return obj;
//     } catch (error) {
//       console.error("❌ Fetch error:", error);
//       setLoading(false);
//       return {
//         id: messages.length + 2,
//         sender: "assistant",
//         text: "❌ Network error. Please try again.",
//       };
//     }
//   };

//   const formatLegalText = (text: string) => {
//     if (!text) return null;
//     const parts = text.split(/(?=\()/g);
//     return parts.map((part, idx) => (
//       <p key={idx} className="mb-1 leading-relaxed">
//         {part.trim()}
//       </p>
//     ));
//   };

//   return (
//     <div className="min-h-screen bg-[#050609] text-gray-100 flex flex-col">
//       {/* Top nav */}
//       <header className="flex items-center justify-between px-8 py-4 border-b border-white/10 backdrop-blur-md bg-black/40">
//         <div className="flex items-center gap-3">
//           <Logo />
//           <div className="flex items-center gap-2 text-sm text-gray-300">
//             <MessageCircle className="w-5 h-5 text-emerald-400" />
//             <span className="font-medium tracking-wide">
//               LAWgistic – Legal Assistant
//             </span>
//           </div>
//         </div>
//         <NavButtons />
//       </header>

//       <main className="flex-1 flex bg-[url('/law-bg.jpg')] bg-cover bg-center bg-fixed relative overflow-hidden">
//         {/* Dark overlay */}
//         <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-slate-900/80" />

//         {/* Main content */}
//         <div className="relative z-10 flex flex-1">
//           {/* Left info / tips panel */}
//           <aside className="hidden lg:flex w-80 flex-col border-r border-white/10 px-6 py-6 backdrop-blur-2xl bg-white/5 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
//             <div className="flex items-center gap-2 mb-6">
//               <Globe className="w-5 h-5 text-emerald-400" />
//               <span className="text-xs uppercase tracking-[0.2em] text-gray-300">
//                 Tax & Legal Intelligence
//               </span>
//             </div>

//             <h2 className="text-lg font-semibold mb-2 text-white">
//               Draft legal notices instantly
//             </h2>
//             <p className="text-sm text-gray-300 mb-6">
//               Upload a letter or describe your case and get a well‑structured
//               legal draft in seconds.
//             </p>

//             <div className="space-y-4 text-sm">
//               <div className="flex items-start gap-3">
//                 <Lightbulb className="w-4 h-4 text-amber-400 mt-0.5" />
//                 <div>
//                   <p className="font-medium text-gray-100">Quick prompts</p>
//                   <ul className="mt-1 text-gray-300 space-y-1 text-xs">
//                     <li>• Draft a notice to the tax commissioner</li>
//                     <li>• Summarise this legal document</li>
//                     <li>• Explain this section in simple terms</li>
//                   </ul>
//                 </div>
//               </div>

//               <div className="flex items-start gap-3">
//                 <Search className="w-4 h-4 text-sky-400 mt-0.5" />
//                 <div>
//                   <p className="font-medium text-gray-100">Document aware</p>
//                   <p className="mt-1 text-gray-300 text-xs">
//                     Attach PDF, DOCX or images and ask questions like
//                     “Extract the key obligations from this letter”.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-auto pt-6 border-t border-white/10 text-xs text-gray-400">
//               <p className="flex items-center gap-2">
//                 <Bot className="w-4 h-4 text-emerald-400" />
//                 LAWgistic does not provide legal advice. Always review drafts
//                 before use.
//               </p>
//             </div>
//           </aside>

//           {/* Chat area */}
//           <section className="flex-1 flex flex-col px-4 sm:px-8 py-6">
//             {/* Chat header / status */}
//             <div className="flex items-center justify-between mb-4">
//               <div>
//                 <h1 className="text-base sm:text-lg font-semibold text-white">
//                   Ask your right.
//                 </h1>
//                 <p className="text-xs text-gray-300 mt-1">
//                   Secure session · Your uploads stay within this browser tab.
//                 </p>
//               </div>
//               <div className="flex items-center gap-2 text-xs text-gray-300">
//                 <span
//                   className={`w-2 h-2 rounded-full ${
//                     loading ? "bg-emerald-400 animate-pulse" : "bg-gray-500"
//                   }`}
//                 />
//                 <span>{loading ? "Drafting response…" : "Ready"}</span>
//               </div>
//             </div>

//             {/* Messages container */}
//             <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col">
//               <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
//                 {messages.length === 0 && (
//                   <div className="h-full flex flex-col items-center justify-center text-center text-gray-300 text-sm">
//                     <MessageCircle className="w-8 h-8 mb-3 text-emerald-400" />
//                     <p className="font-medium mb-1">
//                       Start by describing your notice.
//                     </p>
//                     <p className="max-w-md text-xs text-gray-400">
//                       Example: “Draft a notice to Henry.PVt.ltd seeking
//                       information on cost of goods sold for the year 2023.”
//                     </p>
//                   </div>
//                 )}

//                 {messages.map((msg) => (
//                   <div
//                     key={msg.id}
//                     className={`flex ${
//                       msg.sender === "user" ? "justify-end" : "justify-start"
//                     }`}
//                   >
//                     <div
//                       className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-lg ${
//                         msg.sender === "user"
//                           ? "bg-emerald-500/90 text-white border border-emerald-300/60"
//                           : "bg-black/60 text-gray-100 border border-white/10"
//                       }`}
//                     >
//                       {formatLegalText(msg.text) || (
//                         <p className="leading-relaxed whitespace-pre-wrap">
//                           {msg.text}
//                         </p>
//                       )}

//                       {msg.source && (
//                         <div className="mt-2 pt-2 border-t border-white/10 text-[11px] text-emerald-200">
//                           <p className="font-semibold mb-1">Source</p>
//                           <a
//                             href={msg.source}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="underline underline-offset-2 hover:text-emerald-100 break-all"
//                           >
//                             {msg.source}
//                           </a>
//                           {msg.sourceContent && (
//                             <p className="mt-1 text-[11px] text-emerald-50/80 line-clamp-3">
//                               {msg.sourceContent}
//                             </p>
//                           )}
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 ))}

//                 {loading && (
//                   <div className="flex justify-start">
//                     <div className="inline-flex items-center gap-3 rounded-2xl px-4 py-2 bg-black/60 border border-white/10 text-xs text-gray-200">
//                       <TypingDots />
//                       <span>Analyzing your request…</span>
//                     </div>
//                   </div>
//                 )}

//                 <div ref={messagesEndRef} />
//               </div>

//               {/* Input area */}
//               <div className="border-t border-white/10 bg-black/60 px-3 sm:px-4 py-3">
//                 <div className="flex items-end gap-2">
//                   <button
//                     type="button"
//                     onClick={() =>
//                       document.getElementById("hiddenFileInput")?.click()
//                     }
//                     className="p-2 rounded-xl border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 transition-colors"
//                     title="Attach document"
//                   >
//                     <Paperclip className="w-4 h-4" />
//                   </button>

//                   <textarea
//                     className="flex-1 resize-none bg-transparent border border-white/15 rounded-xl px-3 py-2 text-sm text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-400/80 max-h-28"
//                     rows={1}
//                     value={inputValue}
//                     placeholder="Describe the notice, include parties, dates, and what you are requesting…"
//                     onChange={(e) => setInputValue(e.target.value)}
//                     onKeyDown={(e) => {
//                       if (e.key === "Enter" && !e.shiftKey) {
//                         e.preventDefault();
//                         handleSendMessage();
//                       }
//                     }}
//                   />

//                   <button
//                     type="button"
//                     onClick={handleSendMessage}
//                     disabled={loading || (!inputValue.trim() && !uploadedFile)}
//                     className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-900/60 disabled:text-emerald-200/60 text-white shadow-lg shadow-emerald-500/30 transition-colors"
//                     title="Send"
//                   >
//                     <ArrowUp className="w-4 h-4" />
//                   </button>
//                 </div>

//                 <input
//                   id="hiddenFileInput"
//                   type="file"
//                   className="hidden"
//                   onChange={handleUpload}
//                 />

//                 <div className="mt-2 flex justify-between text-[11px] text-gray-400">
//                   <span>Press Enter to send · Shift + Enter for a new line</span>
//                   <span>Supports PDF, DOCX, images</span>
//                 </div>
//               </div>
//             </div>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// }


//++++++++++++++++++++++++++++++++++++++++++++++++++++
//WORKING
//++++++++++++++++++++++++++++++++++++++++++++++++++++

// "use client";

// import { Globe, Lightbulb, Search, ArrowUp, Paperclip } from "lucide-react";
// import { useEffect, useRef, useState } from "react";

// import TypingDots from "./TypingDots";
// import NavButtons from "./NavButtons";
// import Logo from "./Logo";

// interface Message {
//   id: number;
//   sender: "user" | "assistant" | "system";
//   text: string;
//   source?: string;
//   sourceContent?: string;
// }

// export default function ChatBox() {
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);

//   const [inputValue, setInputValue] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [uploadedFile, setUploadedFile] = useState<File | null>(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];
//     if (!file) return;

//     const newMessage: Message = {
//       id: messages.length + 1,
//       sender: "user",
//       text: `📄 Uploaded: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
//     };

//     setMessages((prev) => [...prev, newMessage]);
//     setUploadedFile(file);
//     console.log("✅ File stored:", file.name);
//   };

//   const handleSendMessage = async () => {
//     if (!inputValue.trim() && !uploadedFile) return;
//     if (loading) return;

//     const userMsgText =
//       inputValue.trim() ||
//       (uploadedFile ? `📄 Processing: ${uploadedFile.name}` : "");

//     const userMsg: Message = {
//       id: messages.length + 1,
//       sender: "user",
//       text: userMsgText,
//     };

//     setMessages((prev) => [...prev, userMsg]);

//     const queryText = inputValue.trim();
//     setInputValue("");

//     const response = await getAnswer(queryText);
//     setMessages((prev) => [...prev, response]);
//   };

//   const getAnswer = async (query: string): Promise<Message> => {
//     setLoading(true);

//     const formData = new FormData();
//     formData.append("query", query);
//     formData.append("session_id", "web-session");

//     if (uploadedFile) {
//       formData.append("file", uploadedFile);
//       console.log("📤 Sending file + query:", uploadedFile.name);
//     } else {
//       console.log("📤 Sending TEXT ONLY:", query);
//     }

//     try {
//       const response = await fetch("/api/chat", {
//         method: "POST",
//         body: formData,
//       });

//       const data = await response.json();
//       console.log("✅ Frontend got response:", data);

//       const obj: Message = {
//         id: messages.length + 2,
//         sender: "assistant",
//         text: data?.answer || "⚠️ No answer in response",
//       };

//       // Legal source handling (kept from original)
//       const keywords = ["case", "tax", "citation", "law", "court"];
//       if (keywords.some((word) => query.toLowerCase().includes(word))) {
//         let source = data?.sources?.[0]?.metadata?.source || "";
//         if (source.includes("question")) {
//           source = source.replace(/\.\w+$/, ".docx");
//         }

//         obj.source =
//           "https://lawgistics-sys.github.io/lawgistics/docs/" + source;
//         obj.sourceContent = data?.sources?.[0]?.page_content || "";
//       }

//       setLoading(false);
//       setUploadedFile(null);
//       return obj;
//     } catch (error) {
//       console.error("❌ Fetch error:", error);
//       setLoading(false);
//       return {
//         id: messages.length + 2,
//         sender: "assistant",
//         text: "❌ Network error. Please try again.",
//       };
//     }
//   };

//   // Improved formatter for letters, but keeps normal messages simple
//   function formatLegalText(text: string) {
//     if (!text) return null;

//     const looksLikeLetter =
//       text.includes("INTERNAL REVENUE COMMISSION") ||
//       text.includes("Dear Sir") ||
//       text.includes("Dear Sir/Madam") ||
//       text.includes("Subject:") ||
//       text.includes("Yours faithfully");

//     // If not a letter, just split on blank lines and keep your current feel
//     if (!looksLikeLetter) {
//       return text.split(/\n{2,}/g).map((part, idx) => (
//         <p
//           key={idx}
//           className="mb-1 leading-relaxed whitespace-pre-wrap text-sm text-gray-100"
//         >
//           {part.trim()}
//         </p>
//       ));
//     }

//     // For letters: nice block letter view
//     const paragraphs = text.split(/\n{2,}/g);
//     return (
//       <div className="space-y-3 font-mono text-[13px] leading-relaxed text-gray-100">
//         {paragraphs.map((p, idx) => (
//           <p key={idx} className="whitespace-pre-wrap">
//             {p.trim()}
//           </p>
//         ))}
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#050609] text-gray-100 flex flex-col">
//       {/* Top bar (your existing style conceptually) */}
//       <header className="flex items-center justify-between px-8 py-4 border-b border-white/10 bg-black/60 backdrop-blur">
//         <div className="flex items-center gap-3">
//           <Logo />
//           <div className="flex flex-col">
//             <span className="text-xs uppercase tracking-[0.2em] text-gray-300">
//               Tax & Legal Assistant
//             </span>
//             <span className="text-sm text-gray-200">Ask Your Right…</span>
//           </div>
//         </div>
//         <NavButtons />
//       </header>

//       {/* Main content – keeps your dark hero style */}
//       <main className="flex-1 flex flex-col relative overflow-hidden">
//         {/* Background statue etc. is assumed in global CSS / parent */}
//         <div className="flex-1 flex flex-col px-8 py-6">
//           {/* Helper row at top */}
//           <div className="flex flex-wrap items-center justify-between gap-4 mb-4 text-xs text-gray-300">
//             <div className="flex items-center gap-2">
//               <Globe className="w-4 h-4 text-emerald-400" />
//               <span>Draft notices, letters and legal queries.</span>
//             </div>
//             <div className="flex items-center gap-3">
//               <div className="flex items-center gap-1">
//                 <Lightbulb className="w-3 h-3 text-amber-300" />
//                 <span>Better results with clear facts.</span>
//               </div>
//               <div className="hidden sm:flex items-center gap-1">
//                 <Search className="w-3 h-3 text-sky-300" />
//                 <span>Attach files for document‑aware replies.</span>
//               </div>
//             </div>
//           </div>

//           {/* Chat container – keep same base style, only inner card changes */}
//           <div className="flex-1 flex flex-col rounded-2xl border border-white/15 bg-black/50 backdrop-blur-lg shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden">
//             {/* Messages */}
//             <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
//               {messages.length === 0 && (
//                 <div className="h-full flex flex-col items-center justify-center text-center text-sm text-gray-300">
//                   <p className="font-medium mb-2">
//                     Draft a notice or ask a legal question.
//                   </p>
//                   <p className="max-w-xl text-xs text-gray-400">
//                     Example: “Draft a notice to Henry.PVt.ltd seeking
//                     information on cost of goods sold for 2023, addressed from
//                     IRC Papua New Guinea.”
//                   </p>
//                 </div>
//               )}

//               {messages.map((msg, idx) => {
//                 const isAssistant = msg.sender === "assistant";
//                 const isLetter =
//                   msg.text?.includes("INTERNAL REVENUE COMMISSION") ||
//                   msg.text?.includes("Dear Sir") ||
//                   msg.text?.includes("Dear Sir/Madam") ||
//                   msg.text?.includes("Subject:");

//                 return (
//                   <div
//                     key={msg.id ?? idx}
//                     className={`w-full flex ${
//                       isAssistant ? "justify-start" : "justify-end"
//                     }`}
//                   >
//                     <div
//                       className={`max-w-3xl w-full ${
//                         isAssistant && isLetter
//                           ? "bg-white/5 border border-white/25 rounded-2xl p-6 shadow-xl shadow-black/50"
//                           : "bg-white/5 border border-white/15 rounded-2xl p-4"
//                       }`}
//                     >
//                       {/* Letter header + copy only for assistant letters */}
//                       {isAssistant && isLetter && (
//                         <div className="flex items-center justify-between mb-4 border-b border-white/15 pb-2 text-xs text-gray-200">
//                           <span className="uppercase tracking-[0.2em] text-gray-300">
//                             Drafted notice
//                           </span>
//                           <button
//                             type="button"
//                             onClick={() =>
//                               navigator.clipboard.writeText(msg.text)
//                             }
//                             className="px-2 py-1 rounded border border-white/20 hover:bg-white/10 text-[11px] transition-colors"
//                           >
//                             Copy letter
//                           </button>
//                         </div>
//                       )}

//                       {/* Main text */}
//                       {formatLegalText(msg.text)}

//                       {/* Source block (same logic, nicer view) */}
//                       {msg.source && (
//                         <div className="mt-4 pt-3 border-t border-white/15 text-[11px] text-emerald-200 space-y-1">
//                           <div className="font-semibold">Source</div>
//                           <a
//                             href={msg.source}
//                             target="_blank"
//                             rel="noreferrer"
//                             className="underline underline-offset-2 break-all hover:text-emerald-100"
//                           >
//                             {msg.source}
//                           </a>
//                           {msg.sourceContent && (
//                             <p className="mt-1 text-[11px] text-emerald-50/80 max-h-24 overflow-y-auto">
//                               {msg.sourceContent}
//                             </p>
//                           )}
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}

//               {loading && (
//                 <div className="flex justify-start">
//                   <div className="inline-flex items-center gap-3 rounded-2xl px-4 py-2 bg-white/5 border border-white/15 text-xs text-gray-200">
//                     <TypingDots />
//                     <span>Preparing your draft notice…</span>
//                   </div>
//                 </div>
//               )}

//               <div ref={messagesEndRef} />
//             </div>

//             {/* Input area – your existing feel, unchanged except for TS types */}
//             <div className="border-t border-white/15 bg-black/70 px-4 py-3">
//               <div className="flex items-end gap-2">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     document.getElementById("hiddenFileInput")?.click()
//                   }
//                   className="p-2 rounded-xl border border-white/20 bg-white/5 text-gray-200 hover:bg-white/10 transition-colors"
//                 >
//                   <Paperclip className="w-4 h-4" />
//                 </button>

//                 <textarea
//                   className="flex-1 resize-none bg-transparent border border-white/20 rounded-xl px-3 py-2 text-sm text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-400/80 max-h-28"
//                   rows={1}
//                   value={inputValue}
//                   placeholder="Describe the notice, include parties, year, amount, and what information you need…"
//                   onChange={(e) => setInputValue(e.target.value)}
//                   onKeyDown={(e) => {
//                     if (e.key === "Enter" && !e.shiftKey) {
//                       e.preventDefault();
//                       handleSendMessage();
//                     }
//                   }}
//                 />

//                 <button
//                   type="button"
//                   onClick={handleSendMessage}
//                   disabled={loading || (!inputValue.trim() && !uploadedFile)}
//                   className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-900/60 disabled:text-emerald-200/60 text-white shadow-lg shadow-emerald-500/30 transition-colors"
//                 >
//                   <ArrowUp className="w-4 h-4" />
//                 </button>
//               </div>

//               <input
//                 id="hiddenFileInput"
//                 type="file"
//                 className="hidden"
//                 onChange={handleUpload}
//               />

//               <div className="mt-2 flex justify-between text-[11px] text-gray-400">
//                 <span>Enter to send · Shift + Enter for new line</span>
//                 <span>Supports PDF, DOCX, images</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

"use client";

import {
  Globe,
  Lightbulb,
  Search,
  ArrowUp,
  Paperclip,
  MessageCircle,
  Bot,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import TypingDots from "./TypingDots";
import NavButtons from "./NavButtons";
import Logo from "./Logo";

interface Message {
  id: number;
  sender: "user" | "assistant" | "system";
  text: string;
  source?: string;
  sourceContent?: string;
}

export default function ChatBox() {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const newMessage: Message = {
      id: messages.length + 1,
      sender: "user",
      text: `Uploaded ${file.name} (${(file.size / 1024).toFixed(1)} KB)`,
    };

    setMessages((prev) => [...prev, newMessage]);
    setUploadedFile(file);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() && !uploadedFile) return;
    if (loading) return;

    const userMsgText = inputValue.trim();
    const userMsg: Message = {
      id: messages.length + 1,
      sender: "user",
      text: uploadedFile
        ? `Processing ${uploadedFile.name}: ${userMsgText}`
        : userMsgText,
    };

    setMessages((prev) => [...prev, userMsg]);
    const queryText = inputValue.trim();
    setInputValue("");

    const response = await getAnswer(queryText);
    setMessages((prev) => [...prev, response]);
  };

  const getAnswer = async (query: string): Promise<Message> => {
    setLoading(true);
    const formData = new FormData();
    formData.append("query", query);
    formData.append("sessionid", "web-session");

    if (uploadedFile) {
      formData.append("file", uploadedFile);
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      const obj: Message = {
        id: messages.length + 2,
        sender: "assistant",
        text: data?.answer || "No answer in response.",
      };

      // Optional legal-source handling (kept from original)
      const keywords = ["case", "tax", "citation", "law", "court"];
      if (keywords.some((word) => query.toLowerCase().includes(word))) {
        let source = data?.sources?.[0]?.metadata?.source || "";
        if (source.includes("question")) {
          source = source.replace(".question", ".docx");
        }
        if (source) {
          obj.source = `https://lawgistics-sys.github.io/lawgistics/docs/${source}`;
          obj.sourceContent = data?.sources?.[0]?.pagecontent || "";
        }
      }

      setLoading(false);
      setUploadedFile(null);
      return obj;
    } catch (error) {
      console.error("Fetch error:", error);
      setLoading(false);
      return {
        id: messages.length + 2,
        sender: "assistant",
        text: "Network error. Please try again.",
      };
    }
  };

  // =============== FORMATTER ===============
  function formatLegalText(text: string) {
    if (!text) return null;

    const looksLikeLetter =
      text.includes("INTERNAL REVENUE COMMISSION") &&
      text.includes("Subject:");

    const looksLikeHtml =
      text.includes("<br>") ||
      text.includes("<br/>") ||
      text.includes("<p>") ||
      text.includes("<b>") ||
      text.includes("</div>");

    // If backend ever sends HTML, render as HTML
    if (looksLikeHtml) {
      return (
        <div
          className="whitespace-pre-wrap text-sm leading-relaxed"
          dangerouslySetInnerHTML={{ __html: text }}
        />
      );
    }

    // Plain-text letter: show ALL lines; no hard‑coded "..."
    if (looksLikeLetter) {
      const lines = text.split(/\r?\n/);
      return (
        <div className="font-mono text-[13px] leading-relaxed text-gray-100 space-y-1">
          {lines.map((line, idx) => (
            <p key={idx} className="whitespace-pre-wrap">
              {line}
            </p>
          ))}
        </div>
      );
    }

    // Non-letter answers
    const parts = text.split(/\n{2,}/g);
    return (
      <div>
        {parts.map((part, idx) => (
          <p
            key={idx}
            className="mb-1 leading-relaxed whitespace-pre-wrap text-sm text-gray-100"
          >
            {part.trim()}
          </p>
        ))}
      </div>
    );
  }
  // ========================================

  return (
    <div className="min-h-screen bg-[#050609] text-gray-100 flex flex-col">
      {/* Top nav */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-white/10 backdrop-blur-md bg-black/60">
        <div className="flex items-center gap-3">
          <Logo />
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <span className="font-medium tracking-wide">
              LAWgistic Legal Assistant
            </span>
          </div>
        </div>
        <NavButtons />
      </header>

      {/* Main content */}
      <main className="flex-1 flex bg-[url('/law-bg.jpg')] bg-cover bg-center bg-fixed relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-slate-900/80" />

        <div className="relative z-10 flex flex-1">
          {/* Left panel */}
          <aside className="hidden lg:flex w-80 flex-col border-r border-white/10 px-6 py-6 backdrop-blur-2xl bg-white/5 shadow-[0_0_40px_rgba(0,0,0,0.8)]">
            <div className="flex items-center gap-2 mb-6">
              <Globe className="w-5 h-5 text-emerald-400" />
              <span className="text-xs uppercase tracking-[0.2em] text-gray-300">
                Tax Legal Intelligence
              </span>
            </div>

            <h2 className="text-lg font-semibold mb-2 text-white">
              Draft legal notices instantly
            </h2>
            <p className="text-sm text-gray-300 mb-6">
              Upload a letter or describe your case and get a well‑structured
              legal draft in seconds.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Lightbulb className="w-4 h-4 text-amber-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-100">Quick prompts</p>
                  <ul className="mt-1 text-gray-300 space-y-1 text-xs">
                    <li>Draft a notice to the tax commissioner</li>
                    <li>Summarise this legal document</li>
                    <li>Explain this section in simple terms</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Search className="w-4 h-4 text-sky-400 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-100">Document aware</p>
                  <p className="mt-1 text-gray-300 text-xs">
                    Attach PDF, DOCX or images and ask questions like “Extract
                    the key obligations from this letter.”
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-white/10 text-xs text-gray-400">
              <p className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-emerald-400" />
                LAWgistic does not provide legal advice. Always review drafts
                before use.
              </p>
            </div>
          </aside>

          {/* Chat area */}
          <section className="flex-1 flex flex-col px-4 sm:px-8 py-6">
            {/* Header row */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-base sm:text-lg font-semibold text-white">
                  Ask your right.
                </h1>
                <p className="text-xs text-gray-300 mt-1">
                  Secure session · Your uploads stay within this browser tab.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <span
                  className={`w-2 h-2 rounded-full ${
                    loading ? "bg-emerald-400 animate-pulse" : "bg-gray-500"
                  }`}
                />
                <span>{loading ? "Drafting response" : "Ready"}</span>
              </div>
            </div>

            {/* Messages container */}
            <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col">
              <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center text-gray-300 text-sm">
                    <MessageCircle className="w-8 h-8 mb-3 text-emerald-400" />
                    <p className="font-medium mb-1">
                      Start by describing your notice.
                    </p>
                    <p className="max-w-md text-xs text-gray-400">
                      Example: Draft a notice to Henry.PVt.ltd seeking
                      information on cost of goods sold for the year 2023.
                    </p>
                  </div>
                )}

                {messages.map((msg, idx) => {
                  const isAssistant = msg.sender === "assistant";
                  const isLetter =
                    msg.text?.includes("INTERNAL REVENUE COMMISSION") &&
                    msg.text?.includes("Subject:");

                  return (
                    <div
                      key={msg.id ?? idx}
                      className={`w-full flex ${
                        isAssistant ? "justify-start" : "justify-end"
                      }`}
                    >
                      <div
                        className={`max-w-3xl w-full ${
                          isAssistant
                            ? "bg-white/5 border border-white/15 rounded-2xl p-4"
                            : "bg-emerald-500/90 text-white border border-emerald-300/60 rounded-2xl p-4"
                        } shadow-lg`}
                      >
                        {isAssistant && isLetter && (
                          <div className="flex items-center justify-between mb-4 border-b border-white/15 pb-2 text-xs text-gray-200">
                            <span className="uppercase tracking-[0.2em] text-gray-300">
                              Drafted notice
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                navigator.clipboard.writeText(msg.text || "")
                              }
                              className="px-2 py-1 rounded border border-white/20 hover:bg-white/10 text-[11px] transition-colors"
                            >
                              Copy letter
                            </button>
                          </div>
                        )}

                        {isAssistant ? (
                          formatLegalText(msg.text)
                        ) : (
                          <p className="leading-relaxed whitespace-pre-wrap text-sm">
                            {msg.text}
                          </p>
                        )}

                        {msg.source && (
                          <div className="mt-4 pt-3 border-t border-white/15 text-[11px] text-emerald-200 space-y-1">
                            <p className="font-semibold">Source</p>
                            <a
                              href={msg.source}
                              target="_blank"
                              rel="noreferrer"
                              className="underline underline-offset-2 break-all hover:text-emerald-100"
                            >
                              {msg.source}
                            </a>
                            {msg.sourceContent && (
                              <p className="mt-1 text-[11px] text-emerald-500/80 max-h-24 overflow-y-auto">
                                {msg.sourceContent}
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {loading && (
                  <div className="flex justify-start">
                    <div className="inline-flex items-center gap-3 rounded-2xl px-4 py-2 bg-black/60 border border-white/10 text-xs text-gray-200">
                      <TypingDots />
                      <span>Preparing the answer</span>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="border-t border-white/10 bg-black/60 px-3 sm:px-4 py-3">
                <div className="flex items-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      document.getElementById("hiddenFileInput")?.click()
                    }
                    className="p-2 rounded-xl border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 transition-colors"
                    title="Attach document"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>

                  <textarea
                    className="flex-1 resize-none bg-transparent border border-white/15 rounded-xl px-3 py-2 text-sm text-gray-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/70 focus:border-emerald-400/80 max-h-28"
                    rows={1}
                    value={inputValue}
                    placeholder="Describe the notice, include parties, dates, and what you are requesting"
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />

                  <button
                    type="button"
                    onClick={handleSendMessage}
                    disabled={loading || (!inputValue.trim() && !uploadedFile)}
                    className="p-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-900/60 disabled:text-emerald-200/60 text-white shadow-lg shadow-emerald-500/30 transition-colors"
                    title="Send"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                </div>

                <input
                  id="hiddenFileInput"
                  type="file"
                  className="hidden"
                  onChange={handleUpload}
                />

                <div className="mt-2 flex justify-between text-[11px] text-gray-400">
                  <span>Press Enter to send · Shift+Enter for a new line</span>
                  <span>Supports PDF, DOCX, images</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
