"use client";
import Link from "next/link";
import BottomNav from "@/components/BottomNav";

const quickActions = [
  {
    href: "/roadmap",
    emoji: "🗺️",
    label: "Diskarte Roadmap",
    desc: "Your ID journey",
    bg: "#eff6ff",
    accent: "#2563eb",
  },
  {
    href: "/dashboard/quest/nbi",
    emoji: "📋",
    label: "Dala-Dala List",
    desc: "Current checklist",
    bg: "#fffbeb",
    accent: "#d97706",
    badge: "3 left",
  },
  {
    href: "/community",
    emoji: "💬",
    label: "Chika sa Pila",
    desc: "Community tips",
    bg: "#f0fdf4",
    accent: "#16a34a",
    badge: "New",
  },
  {
    href: "/tita",
    emoji: "🤖",
    label: "Tita AI",
    desc: "Ask anything",
    bg: "#faf5ff",
    accent: "#9333ea",
  },
];

const recentActivity = [
  { emoji: "✅", text: "Completed: Barangay Certificate", time: "2 days ago", color: "#16a34a" },
  { emoji: "📋", text: "Checklist updated: NBI Clearance", time: "1 day ago", color: "#2563eb" },
  { emoji: "💬", text: 'Tip upvoted in "Chika sa Pila"', time: "3 hours ago", color: "#d97706" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-dvh pb-24" style={{ background: "#f8fafc" }}>
      {/* Header */}
      <div
        className="px-5 pt-14 pb-6 relative overflow-hidden"
        style={{ background: "linear-gradient(160deg, #1d4ed8 0%, #2563eb 60%, #3b82f6 100%)" }}
      >
        {/* Background decoration */}
        <div
          className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, white 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
        />
        <div
          className="absolute bottom-0 left-1/2 w-32 h-32 rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, white 0%, transparent 70%)", transform: "translate(-50%, 50%)" }}
        />

        <div className="relative z-10">
          <p className="text-blue-200 text-sm font-medium mb-1">Good afternoon! 👋</p>
          <h1 className="text-white text-2xl font-black mb-4">Hello, Juan!</h1>

          {/* Current Quest Card */}
          <div
            className="rounded-2xl p-4"
            style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.2)" }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-200">Current Quest</span>
              <span
                className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ background: "#fbbf24", color: "#78350f" }}
              >
                In Progress
              </span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">🔍</span>
              <div>
                <p className="text-white font-bold text-sm">NBI Clearance</p>
                <p className="text-blue-200 text-xs font-medium">Step 3 of 7 completed</p>
              </div>
            </div>
            {/* Progress bar */}
            <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.2)" }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: "43%", background: "linear-gradient(90deg, #fbbf24, #f59e0b)" }}
              />
            </div>
            <div className="flex items-center justify-between mt-1.5">
              <span className="text-blue-200 text-xs font-medium">3/7 tasks done</span>
              <Link href="/dashboard/quest/nbi" className="text-xs font-bold text-white">
                View Checklist →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-5 flex flex-col gap-6">
        {/* Quick Actions Grid */}
        <section>
          <h2 className="text-base font-black mb-3" style={{ color: "#0f172a" }}>Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, i) => (
              <Link
                key={action.href}
                href={action.href}
                className={`relative flex flex-col gap-2 p-4 rounded-2xl transition-all duration-200 active:scale-95 animate-slide-up delay-${(i + 1) * 100}`}
                style={{ background: action.bg, boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
              >
                {action.badge && (
                  <span
                    className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{ background: action.accent, color: "white" }}
                  >
                    {action.badge}
                  </span>
                )}
                <span className="text-2xl">{action.emoji}</span>
                <div>
                  <p className="text-sm font-black leading-tight" style={{ color: "#0f172a" }}>{action.label}</p>
                  <p className="text-xs font-medium mt-0.5" style={{ color: "#64748b" }}>{action.desc}</p>
                </div>
                <div
                  className="self-start text-xs font-bold px-2 py-1 rounded-lg"
                  style={{ background: action.accent + "22", color: action.accent }}
                >
                  Open →
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Stats Row */}
        <section>
          <h2 className="text-base font-black mb-3" style={{ color: "#0f172a" }}>Your Progress</h2>
          <div className="flex gap-3">
            {[
              { label: "IDs Completed", value: "2", emoji: "🏆", color: "#2563eb" },
              { label: "Quests Active", value: "1", emoji: "⚡", color: "#d97706" },
              { label: "Tips Shared", value: "5", emoji: "💬", color: "#16a34a" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex-1 rounded-2xl p-3 text-center"
                style={{ background: "white", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}
              >
                <div className="text-xl mb-1">{stat.emoji}</div>
                <div className="text-xl font-black" style={{ color: stat.color }}>{stat.value}</div>
                <div className="text-[10px] font-semibold leading-tight" style={{ color: "#94a3b8" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-black" style={{ color: "#0f172a" }}>Recent Activity</h2>
            <button className="text-xs font-bold" style={{ color: "#2563eb" }}>See All</button>
          </div>
          <div className="flex flex-col gap-2">
            {recentActivity.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3.5 rounded-2xl animate-slide-up"
                style={{ background: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", animationDelay: `${i * 0.1}s` }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-base flex-shrink-0"
                  style={{ background: item.color + "15" }}
                >
                  {item.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate" style={{ color: "#0f172a" }}>{item.text}</p>
                  <p className="text-[10px] font-medium" style={{ color: "#94a3b8" }}>{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNav />
    </main>
  );
}
