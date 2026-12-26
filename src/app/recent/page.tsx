"use client";

import Link from "next/link";
import { MovieCard } from "@/components/MovieCard";
import { useWatchlist } from "@/context/WatchlistContext";

export default function RecentPage() {
  const { recent, clearRecent } = useWatchlist();

  return (
    <div className="min-h-screen bg-[#0f1015] px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Recently Viewed
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {recent.length} {recent.length === 1 ? "movie" : "movies"} you opened recently
            </p>
          </div>

          {recent.length > 0 && (
            <button
              type="button"
              onClick={clearRecent}
              className="cursor-pointer rounded-full border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-500/20"
            >
              Clear Recent
            </button>
          )}
        </div>

        {recent.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <p className="text-sm text-zinc-400">
              You haven&apos;t opened any movie pages yet.
            </p>
            <Link
              href="/"
              className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              Discover Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {recent.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
