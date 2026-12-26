"use client";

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

  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4">
      <button
        type="button"
        className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#7c3aed] px-7 py-3 text-xs font-medium text-white shadow-[0_8px_28px_rgba(var(--accent-rgb),0.55)] transition hover:bg-[#6d28d9]"
      >
        <span className="text-[10px]">▶</span>
        <span>Play Now</span>
      </button>

      {children}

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
  );
}
