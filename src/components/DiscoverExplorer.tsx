"use client";

import { useState } from "react";
import { MovieCard } from "@/components/MovieCard";
import type { DiscoverCategory, Genre, Movie } from "@/types/movie";

const LIST_TABS: { id: DiscoverCategory; label: string }[] = [
  { id: "trending", label: "Trending" },
  { id: "top_rated", label: "Top Rated" },
  { id: "now_playing", label: "Now Playing" },
  { id: "upcoming", label: "Upcoming" },
];

interface DiscoverExplorerProps {
  initialMovies: Movie[];
  genres: Genre[];
}

/** Explore page with curated TMDB list tabs, genre filter pills, and MovieCards. */
export function DiscoverExplorer({ initialMovies, genres }: DiscoverExplorerProps) {
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [selectedCategory, setSelectedCategory] = useState<DiscoverCategory | null>("trending");
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [minRating, setMinRating] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const fetchFiltered = async (genre: number | null, year: string, rating: string) => {
    if (!genre && !year && !rating) {
      setSelectedCategory("trending");
      setMovies(initialMovies);
      return;
    }
    setSelectedCategory(null);
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (genre) params.set("genre", String(genre));
      if (year) params.set("year", year);
      if (rating) params.set("rating", rating);
      const res = await fetch(`/api/movies/search?${params.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as { movies: Movie[] };
        setMovies(data.movies);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectCategory = async (category: DiscoverCategory) => {
    setSelectedCategory(category);
    setSelectedGenre(null);
    setSelectedYear("");
    setMinRating("");
    if (category === "trending") {
      setMovies(initialMovies);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`/api/movies/search?list=${category}`);
      if (res.ok) {
        const data = (await res.json()) as { movies: Movie[] };
        setMovies(data.movies);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectGenre = async (genreId: number | null) => {
    const nextGenre = genreId === selectedGenre ? null : genreId;
    setSelectedGenre(nextGenre);
    await fetchFiltered(nextGenre, selectedYear, minRating);
  };

  return (
    <div className="min-h-screen bg-[#0f1015] px-4 py-6 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Discover
            </h1>
            <p className="mt-0.5 text-xs text-zinc-400 sm:mt-1 sm:text-sm">
              Explore trending, top-rated, upcoming films, and browse by genre
            </p>
          </div>

          {/* Curated TMDB List Tabs (1 horizontal scrollable row on mobile) */}
          <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
            {LIST_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectCategory(tab.id)}
                className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === tab.id
                    ? "border-[#8b5cf6] bg-[#7c3aed] text-white shadow-[0_4px_16px_rgba(var(--accent-rgb),0.4)]"
                    : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Genre Filter Pills + Year & Rating Filters */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
          <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible">
            {genres.map((genre) => (
              <button
                key={genre.id}
                type="button"
                onClick={() => handleSelectGenre(genre.id)}
                className={`shrink-0 cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium transition sm:px-3.5 sm:text-xs ${
                  selectedGenre === genre.id
                    ? "border-[#8b5cf6] bg-[#7c3aed]/80 text-white"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {genre.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={selectedYear}
              onChange={(e) => {
                const y = e.target.value;
                setSelectedYear(y);
                fetchFiltered(selectedGenre, y, minRating);
              }}
              className="cursor-pointer rounded-full border border-white/10 bg-[#14151c] px-3 py-1 text-[11px] text-zinc-300 outline-none focus:border-[#8b5cf6] sm:py-1.5 sm:text-xs"
            >
              <option value="">All Years</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2020">2020</option>
            </select>

            <select
              value={minRating}
              onChange={(e) => {
                const r = e.target.value;
                setMinRating(r);
                fetchFiltered(selectedGenre, selectedYear, r);
              }}
              className="cursor-pointer rounded-full border border-white/10 bg-[#14151c] px-3 py-1 text-[11px] text-zinc-300 outline-none focus:border-[#8b5cf6] sm:py-1.5 sm:text-xs"
            >
              <option value="">Any Rating</option>
              <option value="7">★ 7+</option>
              <option value="8">★ 8+</option>
            </select>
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
