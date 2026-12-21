"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWatchlist } from "@/context/WatchlistContext";

/** Minimal glassmorphic navigation bar matching the Aurora dark theme. */
export function Navbar() {
  const pathname = usePathname();
  const { watchlist } = useWatchlist();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070c]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-lg font-bold tracking-tight text-white">
          Movie<span className="text-rose-300">Hub</span>.
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-zinc-400 sm:flex">
          <Link
            href="/"
            className={`transition hover:text-white ${pathname === "/" ? "text-white font-medium" : ""}`}
          >
            Discover
          </Link>
          <Link
            href="/watchlist"
            className={`transition hover:text-white ${pathname === "/watchlist" ? "text-white font-medium" : ""}`}
          >
            Watchlist
          </Link>
        </nav>

        <Link
          href="/watchlist"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          <span>Watchlist</span>
          <span className="rounded-full bg-zinc-900 px-1.5 py-0.5 text-[10px] text-white">
            {watchlist.length}
          </span>
        </Link>
      </div>
    </header>
  );
}
