"use client";
import { Globe, Lightbulb, Search, Cog, ArrowUp, Paperclip } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import TypingDots from "./TypingDots";
import NavButtons from "./NavButtons";
import Logo from "./Logo";
import { uploadFile } from "@/app/api/chat/upload";
interface Messages {
  id: number;
  sender: string;
  text: string;
  source: string;
  sourceContent: string;
}


export default function ChatBox() {
  const messagesEndRef = useRef<HTMLDivElement | null>(null); // 1. Add ref
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Messages[]>([]);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

   const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const res = await uploadFile(file);

      const newMessage = {
        id: messages.length + 1,
        sender: "user",
        text: `📄 Uploaded File: ${file.name}`,
        source: "",
        sourceContent: "",
      };

      setMessages((prev) => [...prev, newMessage]);

      console.log("File uploaded successfully:", res);
    } catch (error) {
      const errorMsg = {
        id: messages.length + 1,
        sender: "assistant",
        text: "❌ File upload failed. Please try again.",
        source: "",
        sourceContent: "",
      };

      setMessages((prev) => [...prev, errorMsg]);
      console.error("Upload failed:", error);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;
    const newMessage = {
      id: messages.length + 1,
      sender: "user",
      text: inputValue.replace(/^[\s\n]+/, ""),
      source: "",
      sourceContent: "",
    };
    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");
    const response = await getAnswer();
    setMessages((prev) => [...prev, response]);
  };
  const getAnswer = async () => {
    setLoading(true);
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: inputValue, // use user input
      }),
    });

    const data = await response.json();
    const obj = {
      id: messages.length + 2,
      sender: "assistant",
      text: data?.answer,
      source: "",
      sourceContent: "",
    };
    const keywords = ["case", "tax", "citation", "law", "court"];
    if (keywords.some((word) => inputValue.toLowerCase().includes(word))) {
      let source = data?.sources?.[0]?.metadata?.source || "";

      // If 'question' is present in the source, replace the extension with '.docx'
      if (source.includes("question")) {
        source = source.replace(/\.\w+$/, ".docx"); // replace extension with .docx
      }

      obj.source = "https://lawgistics-sys.github.io/lawgistics/docs/" + source;
      obj.sourceContent = data?.sources?.[0]?.page_content;
    }
    setLoading(false);
    return obj;
  };
  function formatLegalText(text: string) {
    // Use regex to split at every opening parenthesis `(` and retain the bracket
    const parts = text.split(/(?=\()/g);

    return parts.map((part, idx) => (
      <div key={idx} className="mb-1 leading-relaxed">
        {part.trim()}
      </div>
    ));
  }
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <div
        className={`flex flex-col items-center w-full transition-all duration-700
          ${
            messages.length > 0
              ? "opacity-0 -translate-y-32 pointer-events-none hidden"
              : "opacity-100 translate-y-0 "
          }
        `}
        style={{ willChange: "opacity, transform" }}
      >
        <Logo />
        <NavButtons />
      </div>

      <div
        className={`mb-4 overflow-y-auto space-y-2 scrollbar-thin flex-1 w-4/5 max-h-[480px] ${
          messages.length > 0 ? "" : "hidden"
        }`}
      >
        {messages.map((msg, idx) => (
          <div
            key={msg.id}
            ref={idx === messages.length - 1 ? messagesEndRef : null}
            className={`py-2 rounded pr-6 ${
              msg.sender === "assistant" ? "text-left" : "text-right"
            }`}
          >
            {formatLegalText(msg.text)}
            {msg.source && (
              <div className="relative group inline-block text-xs mt-1">
                <a
                  href={msg.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gray-100 text-gray-800 font-medium px-2.5 py-0.5 rounded-full dark:bg-gray-700 dark:text-gray-300 hover:underline"
                >
                  Source
                </a>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform mb-2 hidden group-hover:block bg-white text-black text-left text-xs rounded shadow-lg px-4 py-3 z-10 w-64 max-w-xs whitespace-normal break-words a">
                  <h4 className="font-semibold text-sm mb-1">{msg.source}</h4>
                  <p className="text-xs">{msg.sourceContent}</p>
                </div>
              </div>
            )}
          </div>
        ))}
        {loading && <TypingDots />}
      </div>
      {/* Messages Area */}

      {/* Input Area */}
      <div
        className={`bg-transparent text-white rounded-xl p-6 pr-0 w-full max-w-2xl mx-auto flex flex-col h-[170px] transition-all duration-700 min-w-4/5
          ${messages.length > 0 ? "opacity-100 " : "opacity-100"}
        `}
      >
        {/* Input Area */}
        <div className="relative w-full border border-white p-6 rounded-xl text-white mt-2 pr-6 h-full items-end min-w-4/5">
          <div className="relative">
            <textarea
              className="w-full h-full resize-none bg-transparent outline-none border-none focus:outline-none focus:border-none text-white mx-2 min-h-full flex flex-1 "
              placeholder="Ask Your Right...."
              value={inputValue.replace(/^[\s\n]+/, "")}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
            />
            {/* Floating Buttons Centered and Overlapping */}
            
            <div className="absolute left-1/2 bottom-0 translate-x-[-50%] translate-y-15 flex space-x-2 z-10 bg-[#333333]">
              <div className="relative group">
                   <input
                      type="file"
                      id="hiddenFileInput"
                      className="hidden"
                      onChange={handleUpload}
                    />
              <button className="shadow-lg rounded-full p-2 hover:bg-gray-400 transition"
                 onClick={() => document.getElementById("hiddenFileInput")?.click()}
              >
                <Paperclip size={20} />
              </button>
                <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1
               whitespace-nowrap text-l text-white bg-black shadow px-2 py-1 rounded
               opacity-0 group-hover:opacity-100 transition">
                  Upload files and more
                </span>
              </div>
              <button className="shadow-lg rounded-full p-2 hover:bg-gray-100 transition">
                <Lightbulb size={20} />
              </button>
              <button className="shadow-lg rounded-full p-2 hover:bg-gray-100 transition">
                <Globe size={20} />
              </button>
              <button className="shadow-lg rounded-full p-2 hover:bg-gray-100 transition">
                <Search size={20} />
              </button>
            </div>
            <div className="absolute right-2 bottom-0 translate-y-15 flex space-x-2">
              <button
                className={`bg-white shadow-lg rounded-md p-2 hover:white transition text-white ${
                  loading && "cursor-wait"
                }`}
                onClick={handleSendMessage}
                type="button"
              >
                <ArrowUp color="black" size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
