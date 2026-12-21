"use client";

import { useWatchlist } from "@/context/WatchlistContext";
import type { Movie } from "@/types/movie";

interface WatchlistButtonProps {
  movie: Movie;
}

/** Play Now button + Add to My List (+) toggle matching the Home Hero style. */
export function WatchlistButton({ movie }: WatchlistButtonProps) {
  const { isSaved, toggleWatchlist } = useWatchlist();
  const saved = isSaved(movie.id);

  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#7c3aed] px-8 py-3 text-xs font-medium text-white shadow-[0_8px_28px_rgba(124,58,237,0.55)] transition hover:bg-[#6d28d9]"
      >
        <span className="text-[10px]">▶</span>
        <span>Play Now</span>
      </button>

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
