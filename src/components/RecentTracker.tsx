"use client";

import { useEffect } from "react";
import { useWatchlist } from "@/context/WatchlistContext";
import type { Movie } from "@/types/movie";

/** Records the opened movie into the user's Recent history. */
export function RecentTracker({ movie }: { movie: Movie }) {
  const { addRecent } = useWatchlist();

  useEffect(() => {
    addRecent(movie);
  }, [movie, addRecent]);

  return null;
}
