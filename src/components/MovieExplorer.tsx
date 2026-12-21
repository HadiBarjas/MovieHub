"use client";

import { useEffect, useState } from "react";
import { MovieCard } from "@/components/MovieCard";
import type { Genre, Movie } from "@/types/movie";

interface MovieExplorerProps {
  initialMovies: Movie[];
  initialIsDemo: boolean;
  genres: Genre[];
}

/** Interactive movie discovery workspace with Aurora hero, live search, and genre filters. */
export function MovieExplorer({
  initialMovies,
  initialIsDemo,
  genres,
}: MovieExplorerProps) {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [isDemo, setIsDemo] = useState(initialIsDemo);
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed && selectedGenre === null) {
      setMovies(initialMovies);
      setIsDemo(initialIsDemo);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams();
        if (trimmed) params.set("q", trimmed);
        if (!trimmed && selectedGenre !== null) {
          params.set("genre", String(selectedGenre));
        }
        const res = await fetch(`/api/movies/search?${params.toString()}`);
        if (res.ok) {
          const data = (await res.json()) as { movies: Movie[]; isDemo: boolean };
          setMovies(data.movies);
          setIsDemo(data.isDemo);
        }
      } finally {
        setIsLoading(false);
      }
    }, 320);

    return () => clearTimeout(timer);
  }, [query, selectedGenre, initialMovies, initialIsDemo]);

  return (
    <div className="relative">
      {/* Top Aurora Hero */}
      <section className="aurora-hero relative border-b border-white/10 px-4 pt-20 pb-20 sm:px-6 sm:pt-28 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-zinc-300 uppercase backdrop-blur-md">
            TMDB Powered Discovery
          </span>

          <h1 className="mt-6 bg-gradient-to-b from-white via-white to-zinc-400 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
            Movie Hub
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            Explore trending films, inspect cast and ratings, and build your personal
            watchlist in a sleek aurora workspace.
          </p>

          <div className="mx-auto mt-8 max-w-xl">
            <div className="glass-card flex items-center gap-3 rounded-full px-5 py-3 shadow-2xl">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4 shrink-0 text-zinc-400"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (e.target.value.trim()) setSelectedGenre(null);
                }}
                placeholder="Search any movie by title..."
                className="w-full bg-transparent text-sm text-white placeholder-zinc-400 outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="cursor-pointer text-xs text-zinc-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {isDemo && (
            <p className="mt-4 text-xs text-amber-300/80">
              Preview mode: add your free <code className="text-amber-200">TMDB_API_KEY</code>{" "}
              in <code className="text-amber-200">.env.local</code> to search thousands of live
              movies.
            </p>
          )}
        </div>
      </section>

      {/* Main Content + Bottom Aurora */}
      <section className="aurora-section px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                {query.trim()
                  ? `Results for "${query.trim()}"`
                  : selectedGenre
                    ? `${genres.find((g) => g.id === selectedGenre)?.name ?? ""} Movies`
                    : "Trending This Week"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedGenre(null);
                }}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  selectedGenre === null && !query.trim()
                    ? "border-white/30 bg-white text-zinc-950"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25 hover:text-white"
                }`}
              >
                Trending
              </button>
              {genres.map((genre) => (
                <button
                  key={genre.id}
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedGenre(genre.id);
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedGenre === genre.id
                      ? "border-white/30 bg-white text-zinc-950"
                      : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="glass-card aspect-[2/3] animate-pulse rounded-2xl"
                />
              ))}
            </div>
          ) : movies.length === 0 ? (
            <div className="glass-card rounded-2xl p-12 text-center text-sm text-zinc-400">
              No movies found. Try a different title or clear your filter.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
