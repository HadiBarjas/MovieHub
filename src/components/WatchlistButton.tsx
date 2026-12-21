"use client";

import { useWatchlist } from "@/context/WatchlistContext";
import type { Movie } from "@/types/movie";

interface WatchlistButtonProps {
  movie: Movie;
}

/** Client toggle button for adding/removing a movie from watchlist on detail pages. */
export function WatchlistButton({ movie }: WatchlistButtonProps) {
  const { isSaved, toggleWatchlist } = useWatchlist();
  const saved = isSaved(movie.id);

  return (
    <button
      type="button"
      onClick={() => toggleWatchlist(movie)}
      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
        saved
          ? "border-rose-400/50 bg-rose-500/20 text-rose-200 hover:bg-rose-500/30"
          : "border-white/20 bg-white text-zinc-950 hover:bg-zinc-200"
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={saved ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        className="h-4 w-4"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
      <span>{saved ? "Saved in Watchlist" : "Add to Watchlist"}</span>
    </button>
  );
}
