"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useWatchlist } from "@/context/WatchlistContext";

type NavKey = "home" | "discover" | "mylist" | "recent" | "settings";

/** Full-height left sidebar with smooth sliding red active indicator. */
export function Sidebar() {
  const pathname = usePathname();
  const { watchlist } = useWatchlist();
  const [activeKey, setActiveKey] = useState<NavKey>(() =>
    pathname === "/watchlist" ? "mylist" : "home",
  );
  const [indicatorTop, setIndicatorTop] = useState<number | null>(null);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<NavKey, HTMLElement | null>>({
    home: null,
    discover: null,
    mylist: null,
    recent: null,
    settings: null,
  });

  useEffect(() => {
    if (pathname === "/watchlist") {
      setActiveKey("mylist");
    } else if (pathname === "/recent") {
      setActiveKey("recent");
    } else if (pathname === "/discover") {
      setActiveKey("discover");
    } else if (pathname === "/") {
      setActiveKey((prev) =>
        prev === "mylist" || prev === "recent" || prev === "discover"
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

  const itemClass = (key: NavKey) =>
    `flex w-full cursor-pointer items-center gap-3 px-6 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
      activeKey === key ? "text-white" : "text-zinc-500 hover:text-zinc-200"
    }`;

  return (
    <aside className="sticky top-0 flex h-screen w-56 shrink-0 flex-col bg-[#0b0c10] py-7">
      {/* Top Brand Logo */}
      <div className="px-6 pb-8">
        <Link
          href="/"
          onClick={() => setActiveKey("home")}
          className="text-xl font-extrabold tracking-tight text-white"
        >
          MovieHub<span className="text-[#8b5cf6]">.</span>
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
            className="pointer-events-none absolute top-0 right-0 z-10 h-5 w-1 rounded-l-full bg-[#8b5cf6] shadow-[0_0_12px_rgba(139,92,246,0.6)]"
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
                <span className="ml-auto rounded-full bg-[#8b5cf6]/20 px-1.5 py-0.5 text-[10px] text-[#a78bfa]">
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
              onClick={() => setActiveKey("settings")}
              className={itemClass("settings")}
            >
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
            </button>
          </nav>
        </div>
      </div>

      {/* Bottom: Log out */}
      <div className="mt-auto">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center gap-3 px-6 py-2.5 text-sm font-medium text-zinc-500 transition hover:text-rose-400"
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
  );
}
