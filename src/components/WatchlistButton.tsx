"use client";

import { useRef, useState } from "react";
import { useWatchlist } from "@/context/WatchlistContext";
import type { Movie } from "@/types/movie";

interface WatchlistButtonProps {
  movie: Movie;
  children?: React.ReactNode;
}

/** Play Now button + optional middle slot (Watch Trailer) + Add to My List (+) toggle. */
export function WatchlistButton({ movie, children }: WatchlistButtonProps) {
  const { isSaved, toggleWatchlist } = useWatchlist();
  const saved = isSaved(movie.id);
  const slotRef = useRef<HTMLSpanElement>(null);
  const [noStreamMsg, setNoStreamMsg] = useState(false);

  const handlePlayNow = () => {
    const trailerBtn = slotRef.current?.querySelector("button");
    if (trailerBtn) {
      trailerBtn.click();
      return;
    }
    setNoStreamMsg(true);
    setTimeout(() => setNoStreamMsg(false), 3000);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={handlePlayNow}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#7c3aed] px-7 py-3 text-xs font-medium text-white shadow-[0_8px_28px_rgba(var(--accent-rgb),0.55)] transition hover:bg-[#6d28d9]"
        >
          <span className="text-[10px]">▶</span>
          <span>Play Now</span>
        </button>

        <span ref={slotRef} className="contents">
          {children}
        </span>

        <button
          type="button"
          onClick={() => toggleWatchlist(movie)}
          title={saved ? "Remove from My List" : "Add to My List"}
          aria-label={saved ? "Remove from My List" : "Add to My List"}
          className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-sm transition ${
            saved
              ? "border-white bg-white text-zinc-950"
              : "border-white/50 text-white/90 hover:border-white hover:text-white"
          }`}
        >
          {saved ? "✓" : "+"}
        </button>
      </div>
      {noStreamMsg && (
        <p className="text-xs text-zinc-300">
          Video stream is unavailable for this title.
        </p>
      )}
    </div>
  );
}
