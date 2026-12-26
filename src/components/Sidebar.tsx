"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchDropdown } from "@/components/SearchDropdown";
import { useWatchlist } from "@/context/WatchlistContext";

type NavKey = "home" | "discover" | "mylist" | "recent" | "settings";
type AccentKey = "purple" | "crimson" | "ocean" | "rose";

const ACCENT_OPTIONS: { id: AccentKey; label: string; color: string }[] = [
  { id: "purple", label: "Purple", color: "#8b5cf6" },
  { id: "crimson", label: "Crimson", color: "#ef4444" },
  { id: "ocean", label: "Ocean", color: "#38bdf8" },
  { id: "rose", label: "Rose", color: "#d5b0b0" },
];

/** Full-height left sidebar with smooth sliding red active indicator. */
export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { watchlist } = useWatchlist();
  const [activeKey, setActiveKey] = useState<NavKey>(() =>
    pathname === "/watchlist"
      ? "mylist"
      : pathname === "/recent"
        ? "recent"
        : pathname === "/discover"
          ? "discover"
          : pathname === "/settings"
            ? "settings"
            : "home",
  );
  const [indicatorTop, setIndicatorTop] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [appearanceOpen, setAppearanceOpen] = useState(false);
  const [accent, setAccent] = useState<AccentKey>("purple");
  const [mobileQuery, setMobileQuery] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const [mobileIndicator, setMobileIndicator] = useState<{ left: number; width: number } | null>(null);
  const prevCountRef = useRef(watchlist.length);
  const [badgeAnim, setBadgeAnim] = useState<"drop" | "lift">("drop");

  useEffect(() => {
    if (watchlist.length > prevCountRef.current) {
      setBadgeAnim("drop");
    } else if (watchlist.length < prevCountRef.current) {
      setBadgeAnim("lift");
    }
    prevCountRef.current = watchlist.length;
  }, [watchlist.length]);

  const mobileNavRef = useRef<HTMLElement>(null);
  const mobileTabRefs = useRef<Record<"home" | "discover" | "mylist" | "recent", HTMLAnchorElement | null>>({
    home: null,
    discover: null,
    mylist: null,
    recent: null,
  });

  const navContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<NavKey, HTMLElement | null>>({
    home: null,
    discover: null,
    mylist: null,
    recent: null,
    settings: null,
  });

  useEffect(() => {
    if (!mobileOpen) {
      setSettingsOpen(false);
      setAppearanceOpen(false);
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!settingsOpen) {
      setAppearanceOpen(false);
    }
  }, [settingsOpen]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("moviehub_accent") as AccentKey | null;
      if (saved && ACCENT_OPTIONS.some((o) => o.id === saved)) {
        setAccent(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const selectAccent = (next: AccentKey) => {
    setAccent(next);
    if (next === "purple") {
      delete document.documentElement.dataset.accent;
    } else {
      document.documentElement.dataset.accent = next;
    }
    try {
      localStorage.setItem("moviehub_accent", next);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    setMobileOpen(false);
    if (pathname === "/watchlist") {
      setActiveKey("mylist");
    } else if (pathname === "/recent") {
      setActiveKey("recent");
    } else if (pathname === "/discover") {
      setActiveKey("discover");
    } else if (pathname === "/") {
      setActiveKey((prev) =>
        prev === "mylist" || prev === "recent" || prev === "discover" || prev === "settings"
          ? "home"
          : prev,
      );
    }
  }, [pathname]);

  useEffect(() => {
    const el = itemRefs.current[activeKey];
    const container = navContainerRef.current;
    if (!el || !container) return;

    const elRect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const centerOffset = elRect.top - containerRect.top + (elRect.height - 20) / 2;
    setIndicatorTop(centerOffset);
  }, [activeKey]);

  useEffect(() => {
    const tabKey =
      activeKey === "home" || activeKey === "discover" || activeKey === "mylist" || activeKey === "recent"
        ? activeKey
        : null;
    if (!tabKey) {
      setMobileIndicator(null);
      return;
    }
    const updateMobileIndicator = () => {
      const el = mobileTabRefs.current[tabKey];
      const nav = mobileNavRef.current;
      if (!el || !nav) return;
      const elRect = el.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      setMobileIndicator({
        left: elRect.left - navRect.left,
        width: elRect.width,
      });
    };
    const raf = requestAnimationFrame(updateMobileIndicator);
    window.addEventListener("resize", updateMobileIndicator);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateMobileIndicator);
    };
  }, [activeKey]);

  const itemClass = (key: NavKey) =>
    `flex w-full cursor-pointer items-center gap-3 px-6 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
      activeKey === key ? "text-white" : "text-zinc-500 hover:text-zinc-200"
    }`;

  useEffect(() => {
    const onDocDown = (e: MouseEvent) => {
      if (mobileSearchRef.current && !mobileSearchRef.current.contains(e.target as Node)) {
        setMobileSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocDown);
    return () => document.removeEventListener("mousedown", onDocDown);
  }, []);

  const submitMobileSearch = (q: string) => {
    const trimmed = q.trim();
    setMobileSearchOpen(false);
    if (!trimmed) {
      router.push("/");
      return;
    }
    router.push(`/?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <>
      {/* Mobile Top Header (Brand + Search only) */}
      <header className="sticky top-0 z-[80] flex items-center gap-3 border-b border-white/[0.06] bg-[#0b0c10]/95 px-3.5 py-2.5 backdrop-blur-md md:hidden">
        <Link
          href="/"
          onClick={() => {
            setActiveKey("home");
            setMobileOpen(false);
            setMobileQuery("");
            setMobileSearchOpen(false);
          }}
          className="shrink-0 text-base font-extrabold tracking-tight text-white"
        >
          Movie<span className="text-[#8b5cf6]">Hub</span>
        </Link>

        {/* Search input moved into Mobile Header with Live Dropdown + Submit */}
        <div ref={mobileSearchRef} className="relative min-w-0 flex-1">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitMobileSearch(mobileQuery);
            }}
            className="group relative flex w-full items-center rounded-full border border-white/15 bg-[#1a1b23]/85 px-3 py-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.25)] transition-all duration-300 hover:border-white/30 hover:bg-[#222533]/90 focus-within:border-[#8b5cf6] focus-within:bg-[#222533]/95 focus-within:shadow-[0_0_16px_rgba(var(--accent-rgb),0.38)]"
          >
            <button type="submit" aria-label="Search" className="mr-2 flex shrink-0 cursor-pointer items-center">
              <svg
                className="h-3.5 w-3.5 shrink-0 fill-zinc-400 transition-colors duration-200 group-focus-within:fill-[#8b5cf6]"
                viewBox="0 0 24 24"
              >
                <path d="M15.5 14h-.79l-.28-.27A6.518 6.518 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
            </button>
            <input
              type="text"
              value={mobileQuery}
              onFocus={() => setMobileSearchOpen(true)}
              onChange={(e) => {
                setMobileQuery(e.target.value);
                setMobileSearchOpen(true);
              }}
              placeholder="Search..."
              autoComplete="off"
              className="w-full min-w-0 bg-transparent text-xs text-white placeholder:text-zinc-400 focus:outline-none"
            />
            {mobileQuery && (
              <button
                type="button"
                onClick={() => {
                  setMobileQuery("");
                  setMobileSearchOpen(false);
                  if (pathname === "/") router.push("/");
                }}
                className="ml-1 shrink-0 cursor-pointer text-[10px] text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </form>

          <SearchDropdown
            query={mobileQuery}
            isOpen={mobileSearchOpen}
            onClose={() => setMobileSearchOpen(false)}
            onViewAll={() => submitMobileSearch(mobileQuery)}
          />
        </div>
      </header>

      {/* Mobile Profile Popover Menu (Settings & Logout above center avatar) */}
      {mobileOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 9998 }}
          className="md:hidden"
        >
          <div
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            className="absolute inset-0 bg-black/55 backdrop-blur-xs"
          />
          <div
            style={{ position: "fixed", bottom: 78, left: "50%", zIndex: 9999 }}
            className="popover-reveal w-56 rounded-2xl border border-white/10 bg-[#0b0c10] py-2.5 shadow-2xl"
          >
            <div className="border-b border-white/[0.07] px-4 pb-2 mb-1">
              <p className="text-xs font-semibold text-white">Hadi</p>
              <p className="text-[10px] text-zinc-500">Signed in</p>
            </div>
            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              <span className="flex items-center gap-2.5">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4 text-[#8b5cf6]">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                </svg>
                <span>Settings</span>
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`h-3.5 w-3.5 text-zinc-500 transition-transform duration-300 ${settingsOpen ? "rotate-90 text-[#8b5cf6]" : ""}`}
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            {/* Level 1 Animated Accordion: Settings -> Appearance */}
            <div
              className={`grid transition-all duration-150 ease-out ${
                settingsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setAppearanceOpen((prev) => !prev)}
                  className="flex w-full cursor-pointer items-center justify-between py-1.5 pr-4 pl-8 text-left text-[11px] font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white"
                >
                  <span>Appearance</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`h-3 w-3 text-zinc-500 transition-transform duration-150 ${appearanceOpen ? "rotate-90 text-[#8b5cf6]" : ""}`}
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>

                {/* Level 2 Animated Accordion: Appearance -> Accent Colors */}
                <div
                  className={`grid transition-all duration-150 ease-out ${
                    appearanceOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col py-0.5 pl-10 pr-4">
                      {ACCENT_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => selectAccent(opt.id)}
                          className={`flex cursor-pointer items-center gap-2 border-l-2 py-1 pl-2.5 text-left text-[11px] font-medium transition-colors duration-150 ${
                            accent === opt.id
                              ? "border-[#8b5cf6] text-white"
                              : "border-transparent text-zinc-500 hover:text-zinc-200"
                          }`}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: opt.color }}
                          />
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-left text-xs font-medium text-rose-400 transition hover:bg-rose-500/10 hover:text-rose-300"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Navigation Bar with Curved Notch & Centered Profile Avatar */}
      <nav
        ref={mobileNavRef}
        aria-label="Mobile Navigation"
        style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9990 }}
        className="flex h-16 items-center justify-around px-2 md:hidden"
      >
        {/* Curved Notch Background (Left + Center SVG Curve + Right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-stretch"
        >
          <div className="flex-1 rounded-tl-2xl border-t border-white/[0.08] bg-[#0b0c10]/95 backdrop-blur-md" />
          <svg
            viewBox="0 0 92 64"
            preserveAspectRatio="none"
            className="h-full w-[92px] shrink-0"
          >
            <path
              d="M 0 0 C 18 0, 20 30, 46 30 C 72 30, 74 0, 92 0 L 92 64 L 0 64 Z"
              fill="#0b0c10"
              fillOpacity="0.95"
            />
            <path
              d="M 0 0.5 C 18 0.5, 20 30.5, 46 30.5 C 72 30.5, 74 0.5, 92 0.5"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />
          </svg>
          <div className="flex-1 rounded-tr-2xl border-t border-white/[0.08] bg-[#0b0c10]/95 backdrop-blur-md" />
        </div>

        {/* Sliding Top Glow Bar Indicator */}
        {mobileIndicator && (
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${mobileIndicator.left}px)`,
              width: `${mobileIndicator.width}px`,
              transition: "transform 340ms cubic-bezier(0.22, 1, 0.36, 1), width 280ms ease",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 z-[5] flex justify-center"
          >
            <span className="h-[3px] w-9 rounded-b-full bg-[#8b5cf6] shadow-[0_2px_12px_rgba(var(--accent-rgb),0.9)]" />
          </span>
        )}

        <Link
          href="/"
          ref={(el) => {
            mobileTabRefs.current.home = el;
          }}
          onClick={() => {
            setActiveKey("home");
            setMobileOpen(false);
          }}
          className={`relative z-10 flex flex-col items-center gap-1 px-2 py-1 text-[10px] font-medium transition-colors duration-300 ${
            activeKey === "home" ? "text-white" : "text-zinc-500"
          }`}
        >
          <svg viewBox="0 0 24 24" fill={activeKey === "home" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" className={`h-5 w-5 transition-colors duration-300 ${activeKey === "home" ? "text-[#8b5cf6]" : ""}`}>
            <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
          </svg>
          <span>Home</span>
        </Link>

        <Link
          href="/discover"
          ref={(el) => {
            mobileTabRefs.current.discover = el;
          }}
          onClick={() => {
            setActiveKey("discover");
            setMobileOpen(false);
          }}
          className={`relative z-10 flex flex-col items-center gap-1 px-2 py-1 text-[10px] font-medium transition-colors duration-300 ${
            activeKey === "discover" ? "text-white" : "text-zinc-500"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-5 w-5 transition-colors duration-300 ${activeKey === "discover" ? "text-[#8b5cf6]" : ""}`}>
            <circle cx="12" cy="12" r="9" />
            <path d="m15.5 8.5-2.2 5.3-5.3 2.2 2.2-5.3 5.3-2.2Z" />
          </svg>
          <span>Discover</span>
        </Link>

        {/* Center Highlighted Profile Avatar inside Notch */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Profile & Settings"
          className={`relative z-10 -mt-9 flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 bg-gradient-to-br from-[#7c3aed] via-[#a855f7] to-[#3b82f6] shadow-[0_6px_22px_rgba(var(--accent-rgb),0.55)] transition ${
            mobileOpen ? "scale-105 border-white ring-2 ring-[#8b5cf6]/60" : "border-[#0b0c10]"
          }`}
        >
          <svg viewBox="0 0 36 36" className="h-11 w-11">
            <circle cx="18" cy="14" r="6" fill="#fde68a" />
            <path
              d="M12 13c0-4 2.5-7 6-7s6 3 6 7c-1-1.8-3-2.5-6-2.5S13 11.2 12 13Z"
              fill="#1e1b4b"
            />
            <circle cx="16" cy="14" r="0.9" fill="#1e1b4b" />
            <circle cx="20" cy="14" r="0.9" fill="#1e1b4b" />
            <path
              d="M16.2 16.5c.8.8 2.8.8 3.6 0"
              stroke="#b45309"
              strokeWidth="1.1"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M7 33c1.5-6.5 5.5-9.5 11-9.5s9.5 3 11 9.5"
              fill="#1e1b4b"
            />
          </svg>
          <span className="absolute right-0.5 bottom-0.5 h-2.5 w-2.5 rounded-full border border-[#0b0c10] bg-emerald-400" />
        </button>

        <Link
          href="/watchlist"
          ref={(el) => {
            mobileTabRefs.current.mylist = el;
          }}
          onClick={() => {
            setActiveKey("mylist");
            setMobileOpen(false);
          }}
          className={`relative z-10 flex flex-col items-center gap-1 px-2 py-1 text-[10px] font-medium transition-colors duration-300 ${
            activeKey === "mylist" ? "text-white" : "text-zinc-500"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-5 w-5 transition-colors duration-300 ${activeKey === "mylist" ? "text-[#8b5cf6]" : ""}`}>
            <path d="M5 4h14a1 1 0 0 1 1 1v16l-8-4-8 4V5a1 1 0 0 1 1-1Z" />
          </svg>
          <span>My List</span>
          {watchlist.length > 0 && (
            <span
              key={watchlist.length}
              className={`${badgeAnim === "drop" ? "badge-drop" : "badge-lift"} absolute top-0.5 right-0.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#8b5cf6] px-1 text-[8px] font-bold text-white shadow-[0_0_8px_rgba(var(--accent-rgb),0.7)]`}
            >
              {watchlist.length}
            </span>
          )}
        </Link>

        <Link
          href="/recent"
          ref={(el) => {
            mobileTabRefs.current.recent = el;
          }}
          onClick={() => {
            setActiveKey("recent");
            setMobileOpen(false);
          }}
          className={`relative z-10 flex flex-col items-center gap-1 px-2 py-1 text-[10px] font-medium transition-colors duration-300 ${
            activeKey === "recent" ? "text-white" : "text-zinc-500"
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={`h-5 w-5 transition-colors duration-300 ${activeKey === "recent" ? "text-[#8b5cf6]" : ""}`}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <span>Recent</span>
        </Link>
      </nav>

      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-56 shrink-0 flex-col border-r border-white/[0.06] bg-[#0b0c10] py-7 md:flex">
      {/* Top Brand Logo */}
      <div className="px-6 pb-8">
        <Link
          href="/"
          onClick={() => setActiveKey("home")}
          className="text-xl font-extrabold tracking-tight text-white"
        >
          Movie<span className="text-[#8b5cf6]">Hub</span>
        </Link>
      </div>

      {/* Navigation Sections Wrapper with Sliding Purple Bar */}
      <div ref={navContainerRef} className="relative">
        {indicatorTop !== null && (
          <span
            aria-hidden="true"
            style={{
              transform: `translateY(${indicatorTop}px)`,
              transition: "transform 360ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="pointer-events-none absolute top-0 right-0 z-10 h-5 w-1 rounded-l-full bg-[#8b5cf6] shadow-[0_0_12px_rgba(var(--accent-rgb),0.6)]"
          />
        )}

        {/* Section 1: Menu */}
        <div>
          <p className="mb-2.5 px-6 text-[11px] font-medium text-zinc-600">Menu</p>
          <nav className="space-y-0.5">
            <Link
              href="/"
              ref={(el) => {
                itemRefs.current.home = el;
              }}
              onClick={() => setActiveKey("home")}
              className={itemClass("home")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill={activeKey === "home" ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.8"
                className={`h-4 w-4 transition-colors ${activeKey === "home" ? "text-[#8b5cf6]" : ""}`}
              >
                <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />
              </svg>
              <span>Home</span>
            </Link>

            <Link
              href="/discover"
              ref={(el) => {
                itemRefs.current.discover = el;
              }}
              onClick={() => setActiveKey("discover")}
              className={itemClass("discover")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`h-4 w-4 transition-colors ${activeKey === "discover" ? "text-[#8b5cf6]" : ""}`}
              >
                <circle cx="12" cy="12" r="9" />
                <path d="m15.5 8.5-2.2 5.3-5.3 2.2 2.2-5.3 5.3-2.2Z" />
              </svg>
              <span>Discover</span>
            </Link>
          </nav>
        </div>

        {/* Inset Faint Divider */}
        <div className="mx-6 my-5 h-px bg-white/[0.07]" />

        {/* Section 2: Library */}
        <div>
          <p className="mb-2.5 px-6 text-[11px] font-medium text-zinc-600">Library</p>
          <nav className="space-y-0.5">
            <Link
              href="/watchlist"
              ref={(el) => {
                itemRefs.current.mylist = el;
              }}
              onClick={() => setActiveKey("mylist")}
              className={itemClass("mylist")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`h-4 w-4 transition-colors ${activeKey === "mylist" ? "text-[#8b5cf6]" : ""}`}
              >
                <path d="M5 4h14a1 1 0 0 1 1 1v16l-8-4-8 4V5a1 1 0 0 1 1-1Z" />
              </svg>
              <span>My List</span>
              {watchlist.length > 0 && (
                <span
                  key={watchlist.length}
                  className={`${badgeAnim === "drop" ? "badge-drop" : "badge-lift"} ml-auto rounded-full bg-[#8b5cf6]/20 px-1.5 py-0.5 text-[10px] text-[#a78bfa]`}
                >
                  {watchlist.length}
                </span>
              )}
            </Link>

            <Link
              href="/recent"
              ref={(el) => {
                itemRefs.current.recent = el;
              }}
              onClick={() => setActiveKey("recent")}
              className={itemClass("recent")}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`h-4 w-4 transition-colors ${activeKey === "recent" ? "text-[#8b5cf6]" : ""}`}
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
              <span>Recent</span>
            </Link>
          </nav>
        </div>

        {/* Inset Faint Divider */}
        <div className="mx-6 my-5 h-px bg-white/[0.07]" />

        {/* Section 3: Settings (no heading) */}
        <div>
          <nav className="space-y-0.5">
            <button
              type="button"
              ref={(el) => {
                itemRefs.current.settings = el;
              }}
              onClick={() => {
                setActiveKey("settings");
                setSettingsOpen((prev) => !prev);
              }}
              className={`${itemClass("settings")} justify-between`}
            >
              <span className="flex items-center gap-3">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className={`h-4 w-4 transition-colors ${activeKey === "settings" ? "text-[#8b5cf6]" : ""}`}
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                </svg>
                <span>Settings</span>
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`h-3.5 w-3.5 text-zinc-500 transition-transform duration-200 ${settingsOpen ? "rotate-90 text-[#8b5cf6]" : ""}`}
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

            {/* Level 1 Animated Accordion (Desktop): Settings -> Appearance */}
            <div
              className={`grid transition-all duration-150 ease-out ${
                settingsOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setAppearanceOpen((prev) => !prev)}
                  className="flex w-full cursor-pointer items-center justify-between py-2 pr-6 pl-10 text-left text-xs font-medium text-zinc-400 transition hover:text-white"
                >
                  <span>Appearance</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`h-3.5 w-3.5 text-zinc-500 transition-transform duration-150 ${appearanceOpen ? "rotate-90 text-[#8b5cf6]" : ""}`}
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>

                {/* Level 2 Animated Accordion (Desktop): Appearance -> Accent Colors */}
                <div
                  className={`grid transition-all duration-150 ease-out ${
                    appearanceOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="flex flex-col py-0.5 pl-12 pr-6">
                      {ACCENT_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => selectAccent(opt.id)}
                          className={`flex cursor-pointer items-center gap-2 border-l-2 py-1 pl-2.5 text-left text-xs font-medium transition-colors duration-150 ${
                            accent === opt.id
                              ? "border-[#8b5cf6] text-white"
                              : "border-transparent text-zinc-500 hover:text-zinc-200"
                          }`}
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: opt.color }}
                          />
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>

      {/* Bottom: Profile + Log out */}
      <div className="mt-auto space-y-2 border-t border-white/[0.06] pt-4">
        <div className="flex items-center gap-3 px-6 py-1.5">
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-gradient-to-br from-[#7c3aed] via-[#a855f7] to-[#3b82f6] shadow-sm">
            <svg viewBox="0 0 36 36" className="h-9 w-9">
              <circle cx="18" cy="14" r="6" fill="#fde68a" />
              <path
                d="M12 13c0-4 2.5-7 6-7s6 3 6 7c-1-1.8-3-2.5-6-2.5S13 11.2 12 13Z"
                fill="#1e1b4b"
              />
              <circle cx="16" cy="14" r="0.9" fill="#1e1b4b" />
              <circle cx="20" cy="14" r="0.9" fill="#1e1b4b" />
              <path
                d="M16.2 16.5c.8.8 2.8.8 3.6 0"
                stroke="#b45309"
                strokeWidth="1.1"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M7 33c1.5-6.5 5.5-9.5 11-9.5s9.5 3 11 9.5"
                fill="#1e1b4b"
              />
            </svg>
            <span className="absolute right-0.5 bottom-0.5 h-2 w-2 rounded-full border border-[#0b0c10] bg-emerald-400" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">Hadi</p>
            <p className="truncate text-[11px] text-zinc-500">Signed in</p>
          </div>
        </div>

        <button
          type="button"
          className="flex w-full cursor-pointer items-center gap-3 px-6 py-2.5 text-sm font-medium text-rose-400 transition hover:text-rose-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-4 w-4"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </aside>
    </>
  );
}
