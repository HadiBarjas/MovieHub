"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Movie } from "@/types/movie";

interface WatchlistContextValue {
  watchlist: Movie[];
  isSaved: (id: number) => boolean;
  toggleWatchlist: (movie: Movie) => void;
  clearWatchlist: () => void;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);
const STORAGE_KEY = "movie_hub_watchlist";

/** Shares watchlist state persisted in localStorage across all pages. */
export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setWatchlist(JSON.parse(raw) as Movie[]);
      }
    } catch {
      setWatchlist([]);
    }
  }, []);

  const persist = (next: Movie[]) => {
    setWatchlist(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const isSaved = (id: number) => watchlist.some((m) => m.id === id);

  const toggleWatchlist = (movie: Movie) => {
    const exists = isSaved(movie.id);
    const next = exists
      ? watchlist.filter((m) => m.id !== movie.id)
      : [movie, ...watchlist];
    persist(next);
  };

  const clearWatchlist = () => {
    persist([]);
  };

  return (
    <WatchlistContext.Provider
      value={{ watchlist, isSaved, toggleWatchlist, clearWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) {
    throw new Error("useWatchlist must be used within WatchlistProvider");
  }
  return ctx;
}
