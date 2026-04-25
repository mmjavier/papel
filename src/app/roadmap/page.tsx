"use client";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

type NodeStatus = "done" | "active" | "locked";

const roadmapNodes = [
  {
    id: "brgy-cert",
    label: "First-Time Jobseeker Barangay Certificate",
    emoji: "🏘️",
    status: "done" as NodeStatus,
    law: "RA 11261 — FREE",
    time: "1 day",
    href: "/dashboard/quest/brgy-cert",
  },
  {
    id: "psa",
    label: "PSA Birth Certificate",
    emoji: "📄",
    status: "done" as NodeStatus,
    time: "3–7 days",
    href: "/dashboard/quest/psa",
  },
  {
    id: "nbi",
    label: "NBI Clearance",
    emoji: "🔍",
    status: "active" as NodeStatus,
    time: "1–3 days",
    href: "/dashboard/quest/nbi",
    currentStep: 3,
    totalSteps: 7,
  },
  {
    id: "tin",
    label: "TIN / BIR Registration",
    emoji: "💰",
    status: "locked" as NodeStatus,
    time: "1–2 weeks",
    prerequisite: "NBI Clearance",
  },
  {
    id: "sss",
    label: "SSS Number & ID",
    emoji: "🪪",
    status: "locked" as NodeStatus,
    time: "2–4 weeks",
    prerequisite: "TIN",
  },
  {
    id: "philhealth",
    label: "PhilHealth ID",
    emoji: "🏥",
    status: "locked" as NodeStatus,
    time: "2–3 weeks",
    prerequisite: "SSS",
  },
  {
    id: "umid",
    label: "UMID Card",
    emoji: "💳",
    status: "locked" as NodeStatus,
    time: "3–6 months",
    prerequisite: "PhilHealth + Pag-IBIG",
  },
];

const statusConfig = {
  done: { bg: "#dcfce7", border: "#22c55e", dot: "#22c55e", label: "Done", labelColor: "#16a34a", labelBg: "#dcfce7" },
  active: { bg: "#eff6ff", border: "#2563eb", dot: "#2563eb", label: "Active", labelColor: "#1d4ed8", labelBg: "#dbeafe" },
  locked: { bg: "#f8fafc", border: "#e2e8f0", dot: "#cbd5e1", label: "Locked", labelColor: "#94a3b8", labelBg: "#f1f5f9" },
};

export default function RoadmapPage() {
  return (
    <main className="min-h-dvh pb-24" style={{ background: "#f8fafc" }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-6"
        style={{ background: "linear-gradient(160deg, #1d4ed8 0%, #2563eb 100%)" }}
      >
        <Link href="/dashboard" className="flex items-center gap-1.5 text-blue-200 text-sm font-semibold mb-4">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Dashboard
        </Link>
        <h1 className="text-white text-2xl font-black mb-1">Diskarte Roadmap 🗺️</h1>
        <p className="text-blue-200 text-sm font-medium">Your personalized ID journey</p>

        {/* Overall progress */}
        <div className="mt-4 rounded-2xl p-3" style={{ background: "rgba(255,255,255,0.15)" }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-100 text-xs font-bold">Overall Progress</span>
            <span className="text-white text-xs font-black">2/7 IDs</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.2)" }}>
            <div className="h-full rounded-full" style={{ width: "28%", background: "linear-gradient(90deg, #fbbf24, #f59e0b)" }} />
          </div>
        </div>
      </div>

      <div className="px-5 py-6">
        {/* Legend */}
        <div className="flex gap-3 mb-6">
          {(["done", "active", "locked"] as NodeStatus[]).map((s) => (
            <div key={s} className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: statusConfig[s].dot }} />
              <span className="text-xs font-semibold capitalize" style={{ color: "#64748b" }}>{s}</span>
            </div>
          ))}
        </div>

        {/* Roadmap Tree */}
        <div className="relative">
          {roadmapNodes.map((node, i) => {
            const cfg = statusConfig[node.status];
            const isLast = i === roadmapNodes.length - 1;

            return (
              <div key={node.id} className="flex gap-4 animate-slide-up" style={{ animationDelay: `${i * 0.08}s` }}>
                {/* Timeline column */}
                <div className="flex flex-col items-center" style={{ width: 32, flexShrink: 0 }}>
                  {/* Dot */}
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 relative transition-all duration-300"
                    style={{
                      background: cfg.bg,
                      borderColor: cfg.border,
                      boxShadow: node.status === "active" ? `0 0 0 4px ${cfg.border}22` : "none",
                    }}
                  >
                    {node.status === "done" ? (
                      <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke={cfg.dot} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    ) : node.status === "active" ? (
                      <div className="w-3 h-3 rounded-full" style={{ background: cfg.dot }} />
                    ) : (
                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24"><path d="M12 1v1m0 20v1M4.22 4.22l.71.71m13.85 13.85.71.71M1 12h1m20 0h1M4.22 19.78l.71-.71M18.07 5.93l.71-.71" stroke={cfg.dot} strokeWidth="2" strokeLinecap="round" /><path d="M12 17a5 5 0 100-10 5 5 0 000 10z" stroke={cfg.dot} strokeWidth="2" /></svg>
                    )}
                  </div>
                  {/* Line */}
                  {!isLast && (
                    <div
                      className="flex-1 w-0.5 my-1"
                      style={{
                        background: node.status === "done"
                          ? `linear-gradient(to bottom, ${statusConfig.done.dot}, ${statusConfig[roadmapNodes[i + 1].status].dot})`
                          : "#e2e8f0",
                        minHeight: 32,
                      }}
                    />
                  )}
                </div>

                {/* Card */}
                <div className="flex-1 pb-4">
                  {node.status !== "locked" ? (
                    <Link
                      href={node.href!}
                      className="flex flex-col gap-2 p-4 rounded-2xl transition-all duration-200 active:scale-98"
                      style={{
                        background: "white",
                        boxShadow: node.status === "active"
                          ? `0 4px 20px rgba(37,99,235,0.15)`
                          : "0 2px 8px rgba(0,0,0,0.04)",
                        border: node.status === "active" ? `1.5px solid #2563eb` : "1.5px solid transparent",
                      }}
                    >
                      <NodeCardContent node={node} cfg={cfg} />
                    </Link>
                  ) : (
                    <div
                      className="flex flex-col gap-2 p-4 rounded-2xl opacity-60"
                      style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}
                    >
                      <NodeCardContent node={node} cfg={cfg} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </main>
  );
}

function NodeCardContent({
  node,
  cfg,
}: {
  node: (typeof roadmapNodes)[0];
  cfg: (typeof statusConfig)[NodeStatus];
}) {
  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 flex-1">
          <span className="text-xl mt-0.5">{node.emoji}</span>
          <div className="flex-1">
            <p className="text-sm font-bold leading-snug" style={{ color: node.status === "locked" ? "#94a3b8" : "#0f172a" }}>
              {node.label}
            </p>
            {node.law && (
              <span
                className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-1"
                style={{ background: "#fef9c3", color: "#92400e" }}
              >
                {node.law}
              </span>
            )}
          </div>
        </div>
        <span
          className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
          style={{ background: cfg.labelBg, color: cfg.labelColor }}
        >
          {cfg.label}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs font-medium" style={{ color: "#94a3b8" }}>⏱ {node.time}</span>
        {node.prerequisite && (
          <span className="text-xs font-medium" style={{ color: "#94a3b8" }}>🔒 Requires: {node.prerequisite}</span>
        )}
      </div>

      {node.status === "active" && node.currentStep !== undefined && (
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold" style={{ color: "#64748b" }}>Progress</span>
            <span className="text-[10px] font-bold" style={{ color: "#2563eb" }}>{node.currentStep}/{node.totalSteps}</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#e2e8f0" }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${(node.currentStep! / node.totalSteps!) * 100}%`,
                background: "linear-gradient(90deg, #2563eb, #3b82f6)",
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
