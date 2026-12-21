"use client";

import { useState } from "react";
import { MovieCard } from "@/components/MovieCard";
import type { Genre, Movie } from "@/types/movie";

interface DiscoverExplorerProps {
  initialMovies: Movie[];
  genres: Genre[];
}

/** Explore page with genre filter pills and full poster MovieCards. */
export function DiscoverExplorer({ initialMovies, genres }: DiscoverExplorerProps) {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectGenre = async (genreId: number | null) => {
    setSelectedGenre(genreId);
    if (genreId === null) {
      setMovies(initialMovies);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/movies/search?genre=${genreId}`);
      if (res.ok) {
        const data = (await res.json()) as { movies: Movie[] };
        setMovies(data.movies);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1015] px-8 py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Discover
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              Explore trending films and browse by genre
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleSelectGenre(null)}
              className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                selectedGenre === null
                  ? "border-[#8b5cf6] bg-[#7c3aed] text-white shadow-[0_4px_16px_rgba(124,58,237,0.4)]"
                  : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25 hover:text-white"
              }`}
            >
              Trending
            </button>
            {genres.map((genre) => (
              <button
                key={genre.id}
                type="button"
                onClick={() => handleSelectGenre(genre.id)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  selectedGenre === genre.id
                    ? "border-[#8b5cf6] bg-[#7c3aed] text-white shadow-[0_4px_16px_rgba(124,58,237,0.4)]"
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
            No movies found for this genre.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
