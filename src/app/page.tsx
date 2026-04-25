"use client";
import Link from "next/link";
import { useState } from "react";

export default function LandingPage() {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  return (
    <main className="min-h-dvh flex flex-col bg-white overflow-hidden relative">
      {/* Background blobs */}
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #2563eb 0%, transparent 70%)", transform: "translate(30%, -30%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-56 h-56 rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #fbbf24 0%, transparent 70%)", transform: "translate(-30%, 30%)" }}
      />

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center px-6 pt-16 pb-8">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 animate-slide-up">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)" }}
          >
            <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M9 12h6M9 16h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-2xl font-black tracking-tight" style={{ color: "#0f172a" }}>papel</span>
        </div>

        {/* Headline */}
        <div className="mb-10 animate-slide-up delay-100">
          <h1 className="text-4xl font-black leading-tight mb-3" style={{ color: "#0f172a" }}>
            Paperwork,<br />
            <span style={{ color: "#2563eb" }}>minus the</span><br />
            guesswork.
          </h1>
          <p className="text-base font-medium leading-relaxed" style={{ color: "#64748b" }}>
            Get your government IDs and pre-employment docs without the headache. Powered by AI and community <em>diskarte</em>.
          </p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap gap-2 mb-10 animate-slide-up delay-200">
          {["🗺️ AI Roadmap", "📋 Smart Checklists", "💬 Community Tips", "🤖 Tita AI"].map((f) => (
            <span
              key={f}
              className="text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{ background: "#eff6ff", color: "#2563eb" }}
            >
              {f}
            </span>
          ))}
        </div>
      </section>

      {/* Auth Card */}
      <section
        className="rounded-t-[32px] px-6 pt-6 pb-10 animate-slide-up delay-300"
        style={{ background: "#f8fafc", boxShadow: "0 -4px 32px rgba(37,99,235,0.08)" }}
      >
        {/* Tab switcher */}
        <div
          className="flex rounded-2xl p-1 mb-6"
          style={{ background: "#e2e8f0" }}
        >
          {(["login", "signup"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-2.5 rounded-xl text-sm font-bold capitalize transition-all duration-200"
              style={
                tab === t
                  ? { background: "white", color: "#2563eb", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }
                  : { color: "#94a3b8" }
              }
            >
              {t === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>

        {/* Google Sign-in */}
        <button
          className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border font-semibold text-sm mb-4 transition-all duration-200 active:scale-95"
          style={{ borderColor: "#e2e8f0", color: "#0f172a", background: "white" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px" style={{ background: "#e2e8f0" }} />
          <span className="text-xs font-medium" style={{ color: "#94a3b8" }}>or</span>
          <div className="flex-1 h-px" style={{ background: "#e2e8f0" }} />
        </div>

        {/* Email/Password Form */}
        <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
          {tab === "signup" && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl text-sm font-medium outline-none transition-all duration-200 border"
              style={{ borderColor: "#e2e8f0", background: "white", color: "#0f172a" }}
              onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
              onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
            />
          )}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3.5 rounded-2xl text-sm font-medium outline-none transition-all duration-200 border"
            style={{ borderColor: "#e2e8f0", background: "white", color: "#0f172a" }}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3.5 rounded-2xl text-sm font-medium outline-none transition-all duration-200 border"
            style={{ borderColor: "#e2e8f0", background: "white", color: "#0f172a" }}
            onFocus={(e) => (e.target.style.borderColor = "#2563eb")}
            onBlur={(e) => (e.target.style.borderColor = "#e2e8f0")}
          />
          <Link
            href="/onboarding"
            className="w-full py-4 rounded-2xl text-sm font-bold text-center text-white mt-1 transition-all duration-200 active:scale-95 block"
            style={{ background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", boxShadow: "0 4px 16px rgba(37,99,235,0.35)" }}
          >
            {tab === "login" ? "Sign In →" : "Create Account →"}
          </Link>
        </form>

        {tab === "login" && (
          <p className="text-center text-xs mt-4" style={{ color: "#94a3b8" }}>
            Don&apos;t have an account?{" "}
            <button onClick={() => setTab("signup")} className="font-bold" style={{ color: "#2563eb" }}>Sign up</button>
          </p>
        )}
      </section>
    </main>
  );
}
