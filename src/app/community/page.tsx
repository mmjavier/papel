"use client";
import { useState } from "react";
import BottomNav from "@/components/BottomNav";

const DOC_FILTERS = ["All", "NBI Clearance", "PSA", "PhilHealth", "SSS", "TIN / BIR", "Passport"];
const BRANCH_FILTERS = ["All Branches", "QC City Hall", "Pasay Office", "Makati Main", "Manila Central", "Pasig Branch"];

type Tip = {
  id: number;
  author: string;
  avatar: string;
  doc: string;
  branch: string;
  text: string;
  time: string;
  upvotes: number;
  userVote: "up" | "down" | null;
};

const MOCK_TIPS: Tip[] = [
  {
    id: 1,
    author: "Maria Santos",
    avatar: "MS",
    doc: "NBI Clearance",
    branch: "QC City Hall",
    text: "Pumunta ng 6:30 AM! Ang haba ng pila by 8AM. Dalhin na ang lahat ng docs para hindi ka pabalik-balik. Yung guard sa entrance strict sa dress code — collar required.",
    time: "2 hours ago",
    upvotes: 47,
    userVote: null,
  },
  {
    id: 2,
    author: "Carlo Reyes",
    avatar: "CR",
    doc: "NBI Clearance",
    branch: "QC City Hall",
    text: "May nagbebenta ng photocopy sa labas — ₱5 per page lang. Useful pag nakalimutan mo i-photocopy yung docs mo. ATM nearby sa may Mercury Drug.",
    time: "5 hours ago",
    upvotes: 31,
    userVote: "up",
  },
  {
    id: 3,
    author: "Ana Dela Cruz",
    avatar: "AD",
    doc: "PSA",
    branch: "Pasay Office",
    text: "Online appointment system is much faster! Book 2 weeks ahead para makuha mo yung slot mo. Walk-in ay very long wait — like 3-4 hours.",
    time: "1 day ago",
    upvotes: 89,
    userVote: null,
  },
  {
    id: 4,
    author: "Jed Mendoza",
    avatar: "JM",
    doc: "PhilHealth",
    branch: "Makati Main",
    text: "Bring 2x2 photos! They dont always say it online pero kailangan pag personal appearance ka. Black or white background lang pwede.",
    time: "2 days ago",
    upvotes: 24,
    userVote: null,
  },
  {
    id: 5,
    author: "Leah Villanueva",
    avatar: "LV",
    doc: "NBI Clearance",
    branch: "Pasig Branch",
    text: "Pasig branch is underrated! No long queues unlike QC. Parking din available nearby. Highly recommend dito for NBI.",
    time: "3 days ago",
    upvotes: 62,
    userVote: null,
  },
];

const AVATAR_COLORS = ["#2563eb", "#16a34a", "#9333ea", "#d97706", "#dc2626"];

export default function CommunityPage() {
  const [activeDoc, setActiveDoc] = useState("All");
  const [activeBranch, setActiveBranch] = useState("All Branches");
  const [tips, setTips] = useState<Tip[]>(MOCK_TIPS);
  const [newTip, setNewTip] = useState("");
  const [posting, setPosting] = useState(false);

  const filteredTips = tips.filter((t) => {
    const docMatch = activeDoc === "All" || t.doc === activeDoc;
    const branchMatch = activeBranch === "All Branches" || t.branch === activeBranch;
    return docMatch && branchMatch;
  });

  const vote = (id: number, dir: "up" | "down") => {
    setTips((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const wasVoted = t.userVote === dir;
        return {
          ...t,
          upvotes: wasVoted
            ? t.upvotes + (dir === "up" ? -1 : 1)
            : t.upvotes + (dir === "up" ? (t.userVote === "down" ? 2 : 1) : (t.userVote === "up" ? -2 : -1)),
          userVote: wasVoted ? null : dir,
        };
      })
    );
  };

  const postTip = async () => {
    if (!newTip.trim()) return;
    setPosting(true);
    await new Promise((r) => setTimeout(r, 800));
    setTips((prev) => [
      {
        id: Date.now(),
        author: "You",
        avatar: "YO",
        doc: activeDoc === "All" ? "NBI Clearance" : activeDoc,
        branch: activeBranch === "All Branches" ? "QC City Hall" : activeBranch,
        text: newTip,
        time: "Just now",
        upvotes: 1,
        userVote: "up",
      },
      ...prev,
    ]);
    setNewTip("");
    setPosting(false);
  };

  return (
    <main className="min-h-dvh pb-24" style={{ background: "#f8fafc" }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-5"
        style={{ background: "linear-gradient(160deg, #1d4ed8 0%, #2563eb 100%)" }}
      >
        <h1 className="text-white text-2xl font-black mb-1">Chika sa Pila 💬</h1>
        <p className="text-blue-200 text-sm font-medium">Crowdsourced diskarte from the community</p>

        {/* AI Briefing Banner */}
        <div
          className="mt-4 rounded-2xl p-3.5"
          style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)" }}
        >
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-sm">🤖</span>
            <span className="text-blue-100 text-xs font-black uppercase tracking-widest">AI Daily Briefing</span>
          </div>
          <p className="text-white text-sm font-medium leading-relaxed">
            For NBI at QC today: Arrive before 7AM to beat the rush. Most users report the Tuesday–Thursday window has shortest wait times. Bring exact change — card readers are often offline.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 pt-4">
        {/* Document Filter */}
        <div className="flex gap-2 px-5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {DOC_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveDoc(f)}
              className="whitespace-nowrap px-3.5 py-2 rounded-full text-xs font-bold flex-shrink-0 transition-all duration-200 active:scale-95"
              style={
                activeDoc === f
                  ? { background: "#2563eb", color: "white" }
                  : { background: "white", color: "#64748b", border: "1.5px solid #e2e8f0" }
              }
            >
              {f}
            </button>
          ))}
        </div>

        {/* Branch Filter */}
        <div className="flex gap-2 px-5 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {BRANCH_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveBranch(f)}
              className="whitespace-nowrap px-3.5 py-2 rounded-full text-xs font-bold flex-shrink-0 transition-all duration-200 active:scale-95"
              style={
                activeBranch === f
                  ? { background: "#0f172a", color: "white" }
                  : { background: "white", color: "#64748b", border: "1.5px solid #e2e8f0" }
              }
            >
              📍 {f}
            </button>
          ))}
        </div>

        {/* Tip Input */}
        <div className="px-5">
          <div
            className="rounded-2xl p-4"
            style={{ background: "white", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
          >
            <p className="text-xs font-bold mb-2.5" style={{ color: "#64748b" }}>
              At the branch right now? Drop a tip! 👇
            </p>
            <textarea
              value={newTip}
              onChange={(e) => setNewTip(e.target.value)}
              placeholder="Share what you know — queue length, docs needed, pro tips..."
              rows={3}
              className="w-full text-sm font-medium rounded-xl px-3.5 py-3 resize-none outline-none transition-all duration-200 border"
              style={{ borderColor: "#e2e8f0", color: "#0f172a", background: "#f8fafc" }}
              onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
              onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
            />
            <button
              onClick={postTip}
              disabled={posting || !newTip.trim()}
              className="mt-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 active:scale-95 flex items-center gap-1.5 ml-auto"
              style={
                newTip.trim()
                  ? { background: "#2563eb", color: "white" }
                  : { background: "#e2e8f0", color: "#94a3b8" }
              }
            >
              {posting ? "Posting..." : "Post Tip →"}
            </button>
          </div>
        </div>

        {/* Tips Feed */}
        <div className="px-5 flex flex-col gap-3 pb-4">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "#94a3b8" }}>
            {filteredTips.length} tip{filteredTips.length !== 1 ? "s" : ""} found
          </p>
          {filteredTips.map((tip, i) => (
            <div
              key={tip.id}
              className="rounded-2xl p-4 animate-slide-up"
              style={{
                background: "white",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                animationDelay: `${i * 0.08}s`,
              }}
            >
              {/* Author row */}
              <div className="flex items-center gap-2.5 mb-2.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                  style={{ background: AVATAR_COLORS[i % AVATAR_COLORS.length] }}
                >
                  {tip.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold" style={{ color: "#0f172a" }}>{tip.author}</p>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-medium" style={{ color: "#94a3b8" }}>{tip.time}</span>
                    <span className="text-[10px] font-medium" style={{ color: "#94a3b8" }}>·</span>
                    <span className="text-[10px] font-bold" style={{ color: "#2563eb" }}>{tip.doc}</span>
                  </div>
                </div>
                <span
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: "#f1f5f9", color: "#64748b" }}
                >
                  📍 {tip.branch}
                </span>
              </div>

              {/* Tip text */}
              <p className="text-sm font-medium leading-relaxed mb-3" style={{ color: "#334155" }}>{tip.text}</p>

              {/* Vote buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => vote(tip.id, "up")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all duration-200 active:scale-90"
                  style={
                    tip.userVote === "up"
                      ? { background: "#eff6ff", color: "#2563eb" }
                      : { background: "#f8fafc", color: "#64748b" }
                  }
                >
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="text-xs font-bold">{tip.upvotes}</span>
                </button>
                <button
                  onClick={() => vote(tip.id, "down")}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all duration-200 active:scale-90"
                  style={
                    tip.userVote === "down"
                      ? { background: "#fef2f2", color: "#dc2626" }
                      : { background: "#f8fafc", color: "#64748b" }
                  }
                >
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24">
                    <path d="M12 5v14M19 12l-7 7-7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </main>
  );
}
