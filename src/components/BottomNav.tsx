"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    href: "/dashboard",
    label: "Home",
    icon: (active: boolean) => (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path
          d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"
          stroke={active ? "#2563eb" : "#94a3b8"}
          strokeWidth="2"
          strokeLinejoin="round"
          fill={active ? "#eff6ff" : "none"}
        />
        <path d="M9 21V12h6v9" stroke={active ? "#2563eb" : "#94a3b8"} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/roadmap",
    label: "Roadmap",
    icon: (active: boolean) => (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <circle cx="12" cy="5" r="2.5" stroke={active ? "#2563eb" : "#94a3b8"} strokeWidth="2" fill={active ? "#eff6ff" : "none"} />
        <circle cx="12" cy="12" r="2.5" stroke={active ? "#2563eb" : "#94a3b8"} strokeWidth="2" fill={active ? "#eff6ff" : "none"} />
        <circle cx="12" cy="19" r="2.5" stroke={active ? "#2563eb" : "#94a3b8"} strokeWidth="2" fill={active ? "#eff6ff" : "none"} />
        <path d="M12 7.5v2M12 14.5v2" stroke={active ? "#2563eb" : "#94a3b8"} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    href: "/community",
    label: "Chika",
    icon: (active: boolean) => (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path
          d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z"
          stroke={active ? "#2563eb" : "#94a3b8"}
          strokeWidth="2"
          strokeLinejoin="round"
          fill={active ? "#eff6ff" : "none"}
        />
      </svg>
    ),
  },
  {
    href: "/tita",
    label: "Tita AI",
    icon: (active: boolean) => (
      <svg width="22" height="22" fill="none" viewBox="0 0 24 24">
        <path
          d="M12 2a10 10 0 100 20A10 10 0 0012 2z"
          stroke={active ? "#2563eb" : "#94a3b8"}
          strokeWidth="2"
          fill={active ? "#eff6ff" : "none"}
        />
        <path
          d="M8 12s1 2 4 2 4-2 4-2M9 9h.01M15 9h.01"
          stroke={active ? "#2563eb" : "#94a3b8"}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-white border-t border-slate-100 px-2 pb-safe"
      style={{ boxShadow: "0 -2px 24px 0 rgba(0,0,0,0.08)", paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      {navItems.map((item) => {
        const active = pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-0.5 py-2 px-4 rounded-2xl transition-all duration-200"
            style={{ minWidth: 60 }}
          >
            <span className="transition-transform duration-200" style={{ transform: active ? "scale(1.1)" : "scale(1)" }}>
              {item.icon(active)}
            </span>
            <span
              className="text-[10px] font-semibold tracking-wide transition-colors duration-200"
              style={{ color: active ? "#2563eb" : "#94a3b8" }}
            >
              {item.label}
            </span>
            {active && (
              <span className="absolute bottom-1.5 w-1 h-1 rounded-full bg-blue-500" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
