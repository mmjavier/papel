"use client";
import { useState, useRef, useEffect } from "react";
import BottomNav from "@/components/BottomNav";

type Message = {
  id: string;
  role: "user" | "ai";
  text: string;
  time: string;
};

const SUGGESTED = [
  "Mali spelling sa birth cert 😬",
  "Wala akong valid ID at all",
  "How long is a Barangay cert valid?",
  "Pwd ba ang photocopy?",
  "Pano kung expired na NBI?",
];

const MOCK_RESPONSES: Record<string, string> = {
  "Mali spelling sa birth cert 😬":
    "Ay nako, anak! Don't panic — this is actually very common. You need to file a Petition for Correction of Entry (Rule 108) at your Local Civil Registry. You'll need your original PSA Birth Certificate, a government ID, and a barangay certificate. Processing takes 2–6 months. If it's just a clerical error (like one letter), it's simpler and only takes 4–6 weeks under RA 9048.",
  "Wala akong valid ID at all":
    "Hala! Wala pang kahit isa? No worries — we start from scratch! Your first step is a Barangay Certificate (free!) then use that to get a Postal ID (₱504, released in 2 weeks). That Postal ID becomes your first valid ID to unlock everything else. You got this! 💪",
  "How long is a Barangay cert valid?":
    "Ang Barangay Certificate is typically valid for 6 months from date of issuance! Pero some agencies (like NBI) accept it up to 1 year. Always check the specific requirements of the office you're going to. And the good news — it's FREE to get from your barangay hall!",
  "Pwd ba ang photocopy?":
    "It depends, anak! For most requirements, they want the ORIGINAL. But for requirements where photocopy is OK, make sure it's a certified true copy (CTC) — meaning may signature and stamp ng issuing office. Never rely on plain xerox lang ha — baka ipabalik ka nila!",
  "Pano kung expired na NBI?":
    "Expired NBI is actually very common! You just need to renew it — same process as applying new, pero usually faster because you're already in the system. Go to NBI Clearance website, book an appointment, pay ₱130, appear personally. If your record is 'HIT', it may take longer for verification.",
};

const DEFAULT_RESPONSE =
  "Anak, that's a great question! Based on what I know from official government sources and community tips — let me help you figure this out. Could you give me a bit more detail about your situation? For example, which specific document are you having trouble with, and at which office?";

function getTime() {
  return new Date().toLocaleTimeString("en-PH", { hour: "2-digit", minute: "2-digit" });
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: "0",
    role: "ai",
    text: "Hello anak! 👋 Got a weird situation with your paperwork? Ask me anything — I'm here to help you navigate the confusing world of government IDs, walang judgement! 💙",
    time: getTime(),
  },
];

export default function TitaAIPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { id: Date.now().toString(), role: "user", text, time: getTime() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    await new Promise((r) => setTimeout(r, 1200 + Math.random() * 800));

    const response = MOCK_RESPONSES[text] ?? DEFAULT_RESPONSE;
    const aiMsg: Message = { id: (Date.now() + 1).toString(), role: "ai", text: response, time: getTime() };
    setMessages((prev) => [...prev, aiMsg]);
    setTyping(false);
  };

  return (
    <main className="flex flex-col min-h-dvh" style={{ background: "#f8fafc" }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-4 flex items-center gap-3 flex-shrink-0"
        style={{ background: "linear-gradient(160deg, #1d4ed8 0%, #2563eb 100%)" }}
      >
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
          style={{ background: "rgba(255,255,255,0.2)" }}
        >
          🤖
        </div>
        <div className="flex-1">
          <h1 className="text-white font-black text-base leading-tight">Tita AI</h1>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <span className="text-blue-200 text-xs font-medium">Online — RAG-powered</span>
          </div>
        </div>
        <div
          className="px-2.5 py-1 rounded-full text-xs font-bold"
          style={{ background: "rgba(255,255,255,0.15)", color: "white" }}
        >
          Beta
        </div>
      </div>

      {/* Chat Window */}
      <div className="flex-1 overflow-y-auto px-5 py-4 pb-36 flex flex-col gap-3">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-2.5 animate-slide-up ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
          >
            {/* Avatar */}
            {msg.role === "ai" && (
              <div
                className="w-7 h-7 rounded-xl flex items-center justify-center text-sm flex-shrink-0 self-end"
                style={{ background: "#eff6ff" }}
              >
                🤖
              </div>
            )}

            <div className={`flex flex-col gap-1 max-w-[78%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
              <div
                className="px-4 py-3 rounded-2xl text-sm font-medium leading-relaxed"
                style={
                  msg.role === "user"
                    ? {
                        background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                        color: "white",
                        borderBottomRightRadius: 4,
                      }
                    : {
                        background: "white",
                        color: "#0f172a",
                        borderBottomLeftRadius: 4,
                        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      }
                }
              >
                {msg.text}
              </div>
              <span className="text-[10px] font-medium px-1" style={{ color: "#94a3b8" }}>{msg.time}</span>
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {typing && (
          <div className="flex gap-2.5 animate-fade-in">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center text-sm flex-shrink-0 self-end"
              style={{ background: "#eff6ff" }}
            >
              🤖
            </div>
            <div
              className="px-4 py-3.5 rounded-2xl flex items-center gap-1"
              style={{ background: "white", borderBottomLeftRadius: 4, boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: "#94a3b8",
                    animation: `bounce-in 0.8s ease ${i * 0.2}s infinite alternate`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Bottom Input Area */}
      <div
        className="fixed bottom-16 left-0 right-0 px-5 py-3 flex flex-col gap-2"
        style={{
          background: "white",
          borderTop: "1px solid #f1f5f9",
          boxShadow: "0 -4px 24px rgba(0,0,0,0.06)",
          paddingBottom: "max(12px, env(safe-area-inset-bottom))",
        }}
      >
        {/* Suggested Prompts */}
        {messages.length <= 2 && (
          <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold flex-shrink-0 transition-all duration-200 active:scale-95"
                style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}
              >
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Text input row */}
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage(input);
              }
            }}
            placeholder="Ask Tita AI anything..."
            rows={1}
            className="flex-1 px-4 py-3 rounded-2xl text-sm font-medium resize-none outline-none border transition-all duration-200"
            style={{ borderColor: "#e2e8f0", color: "#0f172a", background: "#f8fafc", maxHeight: 96, overflowY: "auto" }}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || typing}
            className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-200 active:scale-90"
            style={
              input.trim() && !typing
                ? { background: "linear-gradient(135deg, #2563eb, #1d4ed8)", boxShadow: "0 4px 12px rgba(37,99,235,0.4)" }
                : { background: "#e2e8f0" }
            }
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke={input.trim() && !typing ? "white" : "#94a3b8"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
