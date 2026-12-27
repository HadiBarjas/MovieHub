"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import type { Movie } from "@/types/movie";

interface WatchlistContextValue {
  watchlist: Movie[];
  recent: Movie[];
  isSaved: (id: number) => boolean;
  toggleWatchlist: (movie: Movie) => void;
  clearWatchlist: () => void;
  addRecent: (movie: Movie) => void;
  clearRecent: () => void;
}

const WatchlistContext = createContext<WatchlistContextValue | null>(null);
const STORAGE_KEY = "movie_hub_watchlist";
const RECENT_STORAGE_KEY = "movie_hub_recent";

/** Shares watchlist and recently-viewed movies persisted in localStorage. */
export function WatchlistProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user } = useAuth();
  const [watchlist, setWatchlist] = useState<Movie[]>([]);
  const [recent, setRecent] = useState<Movie[]>([]);

  useEffect(() => {
    try {
      const rawWatchlist = localStorage.getItem(STORAGE_KEY);
      if (rawWatchlist) setWatchlist(JSON.parse(rawWatchlist) as Movie[]);
    } catch {
      setWatchlist([]);
    }

    try {
      const rawRecent = localStorage.getItem(RECENT_STORAGE_KEY);
      if (rawRecent) setRecent(JSON.parse(rawRecent) as Movie[]);
    } catch {
      setRecent([]);
    }
  }, []);

  const persistWatchlist = (next: Movie[]) => {
    setWatchlist(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const isSaved = (id: number) => Boolean(user) && watchlist.some((m) => m.id === id);

  const toggleWatchlist = (movie: Movie) => {
    if (!user) {
      router.push("/login");
      return;
    }
    const exists = watchlist.some((m) => m.id === movie.id);
    const next = exists
      ? watchlist.filter((m) => m.id !== movie.id)
      : [movie, ...watchlist];
    persistWatchlist(next);
  };

  const clearWatchlist = () => {
    persistWatchlist([]);
  };

  const addRecent = useCallback((movie: Movie) => {
    setRecent((prev) => {
      const filtered = prev.filter((m) => m.id !== movie.id);
      const next = [movie, ...filtered].slice(0, 16);
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearRecent = useCallback(() => {
    setRecent([]);
    localStorage.setItem(RECENT_STORAGE_KEY, "[]");
  }, []);

  return (
    <WatchlistContext.Provider
      value={{
        watchlist,
        recent,
        isSaved,
        toggleWatchlist,
        clearWatchlist,
        addRecent,
        clearRecent,
      }}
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
