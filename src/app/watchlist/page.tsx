"use client";

import Link from "next/link";
import { MovieCard } from "@/components/MovieCard";
import { useWatchlist } from "@/context/WatchlistContext";

export default function WatchlistPage() {
  const { watchlist, clearWatchlist } = useWatchlist();

  return (
    <div className="aurora-hero min-h-[calc(100vh-140px)] px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Your Watchlist
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {watchlist.length} {watchlist.length === 1 ? "movie" : "movies"} saved in
              your browser
            </p>
          </div>

          {watchlist.length > 0 && (
            <button
              type="button"
              onClick={clearWatchlist}
              className="cursor-pointer rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
            >
              Clear Watchlist
            </button>
          )}
        </div>

        {watchlist.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <p className="text-sm text-zinc-400">Your watchlist is empty.</p>
            <Link
              href="/"
              className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Discover Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {watchlist.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
