"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const STATUSES = [
  { id: "ftjs", label: "First-Time Job Seeker", emoji: "🌱", desc: "Looking for your first job" },
  { id: "student", label: "Student", emoji: "🎓", desc: "Currently studying" },
  { id: "employed", label: "Employed", emoji: "💼", desc: "Currently working" },
  { id: "freelancer", label: "Freelancer", emoji: "💻", desc: "Self-employed / gig worker" },
];

const DOCS = [
  { id: "psa", label: "PSA Birth Certificate", emoji: "📄" },
  { id: "school_id", label: "School ID", emoji: "🎒" },
  { id: "brgy_cert", label: "Barangay Certificate", emoji: "🏘️" },
  { id: "voters", label: "Voter's ID / Cert", emoji: "🗳️" },
  { id: "philhealth", label: "PhilHealth ID", emoji: "🏥" },
  { id: "sss", label: "SSS ID / Number", emoji: "🪪" },
  { id: "tin", label: "TIN / BIR", emoji: "💰" },
  { id: "pagibig", label: "Pag-IBIG ID", emoji: "🏠" },
  { id: "nbi", label: "NBI Clearance", emoji: "🔍" },
  { id: "postal", label: "Postal ID", emoji: "📮" },
  { id: "umid", label: "UMID Card", emoji: "💳" },
  { id: "passport", label: "Passport", emoji: "✈️" },
  { id: "none", label: "None of the above", emoji: "🤷" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<string>("");
  const [owned, setOwned] = useState<Set<string>>(new Set());
  const [submitting, setSubmitting] = useState(false);

  const toggleDoc = (id: string) => {
    setOwned((prev) => {
      const next = new Set(prev);
      if (id === "none") {
        return next.has("none") ? new Set() : new Set(["none"]);
      }
      next.delete("none");
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleFinish = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1400));
    router.push("/dashboard");
  };

  const progress = (step / 3) * 100;

  return (
    <main className="min-h-dvh flex flex-col bg-white">
      {/* Progress bar */}
      <div className="h-1.5 w-full" style={{ background: "#e2e8f0" }}>
        <div
          className="h-full transition-all duration-500 rounded-full"
          style={{ width: `${progress}%`, background: "linear-gradient(90deg, #2563eb, #3b82f6)" }}
        />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4">
        {step > 1 ? (
          <button
            onClick={() => setStep((s) => s - 1)}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all active:scale-90"
            style={{ background: "#f1f5f9" }}
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
              <path d="M15 18l-6-6 6-6" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : <div className="w-9" />}
        <div className="flex gap-1.5">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className="rounded-full transition-all duration-300"
              style={{
                width: step === s ? 20 : 8,
                height: 8,
                background: s <= step ? "#2563eb" : "#e2e8f0",
              }}
            />
          ))}
        </div>
        <span className="text-xs font-semibold" style={{ color: "#94a3b8" }}>{step}/3</span>
      </div>

      <div className="flex-1 flex flex-col px-5 pb-8 overflow-y-auto">
        {/* ── Step 1: Status ── */}
        {step === 1 && (
          <div className="flex flex-col gap-5 animate-slide-up">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#2563eb" }}>Step 1 of 3</p>
              <h1 className="text-2xl font-black leading-snug mb-1" style={{ color: "#0f172a" }}>
                Welcome to adulthood. 👋
              </h1>
              <p className="text-sm font-medium" style={{ color: "#64748b" }}>
                Let&apos;s see what we&apos;re working with. What&apos;s your current status?
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {STATUSES.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setStatus(s.id)}
                  className={`flex items-center gap-4 px-4 py-4 rounded-2xl border-2 text-left transition-all duration-200 active:scale-98 animate-slide-up delay-${(i + 1) * 100}`}
                  style={
                    status === s.id
                      ? { borderColor: "#2563eb", background: "#eff6ff" }
                      : { borderColor: "#e2e8f0", background: "white" }
                  }
                >
                  <span className="text-2xl">{s.emoji}</span>
                  <div>
                    <div className="font-bold text-sm" style={{ color: "#0f172a" }}>{s.label}</div>
                    <div className="text-xs font-medium" style={{ color: "#94a3b8" }}>{s.desc}</div>
                  </div>
                  {status === s.id && (
                    <div className="ml-auto w-5 h-5 rounded-full flex items-center justify-center" style={{ background: "#2563eb" }}>
                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={() => status && setStep(2)}
              disabled={!status}
              className="w-full py-4 rounded-2xl font-bold text-sm transition-all duration-200 active:scale-95 mt-auto"
              style={
                status
                  ? { background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "white", boxShadow: "0 4px 16px rgba(37,99,235,0.35)" }
                  : { background: "#e2e8f0", color: "#94a3b8" }
              }
            >
              Next →
            </button>
          </div>
        )}

        {/* ── Step 2: Document Inventory ── */}
        {step === 2 && (
          <div className="flex flex-col gap-5 animate-slide-up">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: "#2563eb" }}>Step 2 of 3</p>
              <h1 className="text-2xl font-black leading-snug mb-1" style={{ color: "#0f172a" }}>
                What&apos;s in your wallet? 💳
              </h1>
              <p className="text-sm font-medium" style={{ color: "#64748b" }}>
                Select all the documents you already have. Be honest — no judgment here!
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {DOCS.map((doc) => {
                const selected = owned.has(doc.id);
                return (
                  <button
                    key={doc.id}
                    onClick={() => toggleDoc(doc.id)}
                    className={`flex flex-col items-start gap-2 p-3.5 rounded-2xl border-2 text-left transition-all duration-200 active:scale-95 ${doc.id === "none" ? "col-span-2" : ""}`}
                    style={
                      selected
                        ? { borderColor: "#2563eb", background: "#eff6ff" }
                        : { borderColor: "#e2e8f0", background: "white" }
                    }
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xl">{doc.emoji}</span>
                      {selected && (
                        <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ background: "#2563eb" }}>
                          <svg width="8" height="8" fill="none" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                        </div>
                      )}
                    </div>
                    <span className="text-xs font-semibold leading-tight" style={{ color: selected ? "#2563eb" : "#0f172a" }}>
                      {doc.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setStep(3)}
              className="w-full py-4 rounded-2xl font-bold text-sm transition-all duration-200 active:scale-95 mt-2"
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "white", boxShadow: "0 4px 16px rgba(37,99,235,0.35)" }}
            >
              Next →
            </button>
          </div>
        )}

        {/* ── Step 3: Summary / Generate ── */}
        {step === 3 && (
          <div className="flex flex-col items-center gap-6 text-center animate-bounce-in">
            <div
              className="w-24 h-24 rounded-3xl flex items-center justify-center mt-8 animate-float"
              style={{ background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", boxShadow: "0 8px 32px rgba(37,99,235,0.4)" }}
            >
              <span className="text-5xl">🗺️</span>
            </div>

            <div>
              <h1 className="text-2xl font-black mb-2" style={{ color: "#0f172a" }}>Ready to generate!</h1>
              <p className="text-sm font-medium leading-relaxed" style={{ color: "#64748b" }}>
                Our AI will now create your personalized <strong>Diskarte Roadmap</strong> based on your profile.
              </p>
            </div>

            {/* Summary */}
            <div className="w-full rounded-2xl p-4 text-left" style={{ background: "#f8fafc", border: "1.5px solid #e2e8f0" }}>
              <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#94a3b8" }}>Your Adulting Audit</p>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-lg">{STATUSES.find((s) => s.id === status)?.emoji}</span>
                <div>
                  <p className="text-xs font-medium" style={{ color: "#94a3b8" }}>Status</p>
                  <p className="text-sm font-bold" style={{ color: "#0f172a" }}>{STATUSES.find((s) => s.id === status)?.label}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-lg">📋</span>
                <div>
                  <p className="text-xs font-medium" style={{ color: "#94a3b8" }}>Documents you have</p>
                  <p className="text-sm font-bold" style={{ color: "#0f172a" }}>
                    {owned.size === 0 || owned.has("none")
                      ? "Starting from scratch"
                      : `${owned.size} document${owned.size > 1 ? "s" : ""}`}
                  </p>
                </div>
              </div>
            </div>

            {status === "ftjs" && (
              <div
                className="w-full rounded-2xl p-4 text-left"
                style={{ background: "#fffbeb", border: "1.5px solid #fbbf24" }}
              >
                <p className="text-xs font-bold mb-1" style={{ color: "#d97706" }}>⚡ RA 11261 Applied</p>
                <p className="text-xs font-medium leading-relaxed" style={{ color: "#92400e" }}>
                  As a First-Time Job Seeker, your first step is a <strong>FREE Barangay Certificate</strong> — you&apos;re entitled to it by law!
                </p>
              </div>
            )}

            <button
              onClick={handleFinish}
              disabled={submitting}
              className="w-full py-4 rounded-2xl font-bold text-sm transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "white", boxShadow: "0 4px 16px rgba(37,99,235,0.35)" }}
            >
              {submitting ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                    <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Generating your roadmap...
                </>
              ) : (
                "🗺️ Generate My Roadmap"
              )}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
