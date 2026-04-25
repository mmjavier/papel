"use client";
import { useState } from "react";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

const CHECKLIST = {
  documents: [
    { id: "1", task: "Valid government-issued ID (any)", done: true },
    { id: "2", task: "PSA Birth Certificate (original)", done: true },
    { id: "3", task: "Barangay Certificate (issued within 6 months)", done: false },
    { id: "4", task: "Printed NBI Online Appointment confirmation", done: false },
  ],
  items: [
    { id: "5", task: "Ballpen (black ink)", done: true },
    { id: "6", task: "Exact change for processing fee (₱130)", done: false },
    { id: "7", task: "Bottled water & snacks (queue can be long!)", done: false },
    { id: "8", task: "Fully charged phone / power bank", done: false },
  ],
  whatToWear: [
    { id: "9", task: "Shirt with collar (no sleeveless/sando)", done: false },
    { id: "10", task: "Closed shoes (required for entry)", done: false },
  ],
};

type CheckItem = { id: string; task: string; done: boolean };

export default function QuestPage() {
  const [lists, setLists] = useState(CHECKLIST);
  const [marked, setMarked] = useState(false);

  const allItems = [...lists.documents, ...lists.items, ...lists.whatToWear];
  const doneCount = allItems.filter((i) => i.done).length;
  const progress = Math.round((doneCount / allItems.length) * 100);

  const toggleItem = (section: keyof typeof CHECKLIST, id: string) => {
    setLists((prev) => ({
      ...prev,
      [section]: prev[section].map((item: CheckItem) =>
        item.id === id ? { ...item, done: !item.done } : item
      ),
    }));
  };

  return (
    <main className="min-h-dvh pb-28" style={{ background: "#f8fafc" }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-6"
        style={{ background: "linear-gradient(160deg, #1d4ed8 0%, #2563eb 100%)" }}
      >
        <Link href="/roadmap" className="flex items-center gap-1.5 text-blue-200 text-sm font-semibold mb-4">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Roadmap
        </Link>
        <div className="flex items-start gap-3 mb-4">
          <span className="text-3xl">🔍</span>
          <div>
            <h1 className="text-white text-xl font-black leading-tight">NBI Clearance</h1>
            <p className="text-blue-200 text-sm font-medium">Dala-Dala Checklist</p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-blue-100 text-xs font-bold">{doneCount} of {allItems.length} tasks done</span>
          <span className="text-white text-xs font-black">{progress}%</span>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.2)" }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, background: "linear-gradient(90deg, #fbbf24, #f59e0b)" }}
          />
        </div>
      </div>

      <div className="px-5 py-5 flex flex-col gap-5">
        {/* AI Insider Briefing */}
        <div
          className="rounded-2xl p-4 animate-slide-up"
          style={{ background: "#fffbeb", border: "1.5px solid #fbbf24" }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-7 h-7 rounded-xl flex items-center justify-center text-sm"
              style={{ background: "#fbbf24" }}
            >
              🤖
            </div>
            <span className="text-xs font-black uppercase tracking-widest" style={{ color: "#d97706" }}>
              Insider Briefing
            </span>
          </div>
          <p className="text-sm font-medium leading-relaxed" style={{ color: "#78350f" }}>
            <strong>QC Main (Quezon Ave):</strong> Queue opens at 7AM — arrive by 6:30AM to get a number below 50. Bring exact change; the machine near the entrance is often broken. Best day: Tuesday or Wednesday.
          </p>
        </div>

        {/* Documents Section */}
        <CheckSection
          title="📄 Documents to Bring"
          items={lists.documents}
          onToggle={(id) => toggleItem("documents", id)}
        />

        {/* Physical Items */}
        <CheckSection
          title="🎒 Physical Items"
          items={lists.items}
          onToggle={(id) => toggleItem("items", id)}
        />

        {/* What to Wear */}
        <CheckSection
          title="👔 What to Wear"
          items={lists.whatToWear}
          onToggle={(id) => toggleItem("whatToWear", id)}
        />

        {/* Mark Done CTA */}
        {!marked ? (
          <button
            onClick={() => setMarked(true)}
            className="w-full py-4 rounded-2xl font-black text-sm transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
            style={{
              background: progress === 100
                ? "linear-gradient(135deg, #22c55e, #16a34a)"
                : "linear-gradient(135deg, #2563eb, #1d4ed8)",
              color: "white",
              boxShadow: progress === 100
                ? "0 4px 16px rgba(34,197,94,0.4)"
                : "0 4px 16px rgba(37,99,235,0.35)",
            }}
          >
            {progress === 100 ? "🎉 Mark as Done!" : `Complete All Tasks (${100 - progress}% left)`}
          </button>
        ) : (
          <div
            className="w-full py-4 rounded-2xl font-black text-sm text-center animate-bounce-in"
            style={{ background: "#dcfce7", color: "#16a34a", border: "1.5px solid #22c55e" }}
          >
            ✅ Quest Complete! Next ID unlocked.
          </div>
        )}

        {/* Community Tips Link */}
        <Link
          href="/community"
          className="flex items-center justify-between p-4 rounded-2xl transition-all active:scale-95"
          style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">💬</span>
            <div>
              <p className="text-sm font-bold" style={{ color: "#0f172a" }}>More tips from the community</p>
              <p className="text-xs font-medium" style={{ color: "#64748b" }}>See what others say about NBI</p>
            </div>
          </div>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </Link>
      </div>

      <BottomNav />
    </main>
  );
}

function CheckSection({
  title,
  items,
  onToggle,
}: {
  title: string;
  items: CheckItem[];
  onToggle: (id: string) => void;
}) {
  return (
    <section
      className="rounded-2xl overflow-hidden animate-slide-up"
      style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
    >
      <div className="px-4 py-3" style={{ background: "#f8fafc", borderBottom: "1px solid #f1f5f9" }}>
        <h2 className="text-sm font-black" style={{ color: "#0f172a" }}>{title}</h2>
      </div>
      {items.map((item, i) => (
        <button
          key={item.id}
          onClick={() => onToggle(item.id)}
          className="w-full flex items-center gap-3.5 px-4 py-3.5 transition-all duration-150 active:bg-slate-50 text-left"
          style={{ borderTop: i > 0 ? "1px solid #f1f5f9" : "none" }}
        >
          {/* Checkbox */}
          <div
            className="w-6 h-6 rounded-lg flex-shrink-0 flex items-center justify-center transition-all duration-200"
            style={
              item.done
                ? { background: "#2563eb", border: "2px solid #2563eb" }
                : { background: "white", border: "2px solid #e2e8f0" }
            }
          >
            {item.done && (
              <svg className="animate-check-pop" width="12" height="12" fill="none" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <span
            className="text-sm font-medium transition-all duration-200 flex-1"
            style={{ color: item.done ? "#94a3b8" : "#0f172a", textDecoration: item.done ? "line-through" : "none" }}
          >
            {item.task}
          </span>
        </button>
      ))}
    </section>
  );
}
