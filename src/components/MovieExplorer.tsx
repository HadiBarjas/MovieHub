"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MovieCard } from "@/components/MovieCard";
import { SearchBar } from "@/components/SearchBar";
import { useWatchlist } from "@/context/WatchlistContext";
import type { Genre, Movie } from "@/types/movie";

interface MovieExplorerProps {
  initialMovies: Movie[];
  heroFeatured: Movie[];
  initialIsDemo: boolean;
  genres: Genre[];
}

/** Single-screen full-bleed movie dashboard matching the iFlix-style layout. */
export function MovieExplorer({ initialMovies, heroFeatured }: MovieExplorerProps) {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const { isSaved, toggleWatchlist } = useWatchlist();
  const [movies, setMovies] = useState<Movie[]>(initialMovies);
  const [query, setQuery] = useState(urlQuery);
  const [isLoading, setIsLoading] = useState(false);

  // Sync if user clicks Home link in Sidebar (clears ?q=)
  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);

  const heroMovies = heroFeatured.slice(0, 5);
  const activeHero = heroMovies[heroIndex] ?? heroFeatured[0] ?? initialMovies[0];
  const prevHero = prevIndex !== null ? heroMovies[prevIndex] : null;

  const goToSlide = (nextIndex: number) => {
    if (nextIndex === heroIndex) return;
    setPrevIndex(heroIndex);
    setHeroIndex(nextIndex);
  };

  // Auto-rotate the 5 featured hero slides every 5 seconds with seamless overlap
  useEffect(() => {
    if (heroMovies.length <= 1) return;
    const interval = setInterval(() => {
      setHeroIndex((curr) => {
        setPrevIndex(curr);
        return (curr + 1) % heroMovies.length;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [heroMovies.length]);

  // Live search + keep ?q= in URL so Back button preserves search results
  useEffect(() => {
    const trimmed = query.trim();
    const targetUrl = trimmed ? `/?q=${encodeURIComponent(trimmed)}` : "/";
    if (window.location.pathname + window.location.search !== targetUrl) {
      window.history.replaceState(null, "", targetUrl);
    }

    if (!trimmed) {
      setMovies(initialMovies);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({ q: trimmed });
        const res = await fetch(`/api/movies/search?${params.toString()}`);
        if (res.ok) {
          const data = (await res.json()) as { movies: Movie[] };
          setMovies(data.movies);
        }
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, initialMovies]);

  const getBackdropUrl = (movie?: Movie | null) =>
    movie?.backdrop_path
      ? movie.backdrop_path.startsWith("http")
        ? movie.backdrop_path
        : `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
      : null;

  const heroBackdrop = getBackdropUrl(activeHero);
  const prevBackdrop = getBackdropUrl(prevHero);

  const continueMovies = movies.slice(0, 8);

  const isSearching = Boolean(query.trim());

  return (
    <div
      className={`flex w-full flex-col bg-[#0f1015] ${
        isSearching ? "min-h-screen" : "lg:h-screen lg:overflow-hidden"
      }`}
    >
      {/* Upper Section: Full-Bleed Hero when browsing, compact Top Bar when searching */}
      <section
        className={`relative w-full shrink-0 overflow-hidden ${
          isSearching ? "border-b border-white/10 pb-5" : "h-[50vh] min-h-[340px]"
        }`}
      >
        {!query.trim() && prevBackdrop && prevHero && prevHero.id !== activeHero?.id && (
          <div
            key={`prev-${prevHero.id}`}
            className="absolute inset-0 overflow-hidden opacity-100"
          >
            <Image
              src={prevBackdrop}
              alt={prevHero.title}
              fill
              sizes="100vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
        )}
        {!query.trim() && heroBackdrop && (
          <div
            key={`active-${activeHero.id}`}
            className="hero-slide-in absolute inset-0 overflow-hidden"
          >
            <Image
              src={heroBackdrop}
              alt={activeHero.title}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_20%]"
            />
          </div>
        )}

        {/* Smooth dark fade at bottom & left into #0f1015 */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1015] via-[#0f1015]/45 to-black/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1015]/90 via-[#0f1015]/30 to-transparent" />

        {/* Overlaid Top Bar */}
        <div className="relative z-20 flex items-center justify-between gap-4 px-8 pt-6">
          <div className="w-full max-w-sm">
            <SearchBar value={query} onChange={setQuery} />
          </div>

          <div
            title="Hadi (Signed in)"
            className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-gradient-to-br from-[#7c3aed] via-[#a855f7] to-[#3b82f6] shadow-md"
          >
            <svg viewBox="0 0 36 36" className="h-9 w-9">
              <circle cx="18" cy="14" r="6" fill="#fde68a" />
              <path
                d="M12 13c0-4 2.5-7 6-7s6 3 6 7c-1-1.8-3-2.5-6-2.5S13 11.2 12 13Z"
                fill="#1e1b4b"
              />
              <circle cx="16" cy="14" r="0.9" fill="#1e1b4b" />
              <circle cx="20" cy="14" r="0.9" fill="#1e1b4b" />
              <path
                d="M16.2 16.5c.8.8 2.8.8 3.6 0"
                stroke="#b45309"
                strokeWidth="1.1"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M7 33c1.5-6.5 5.5-9.5 11-9.5s9.5 3 11 9.5"
                fill="#1e1b4b"
              />
            </svg>
            <span className="absolute right-0.5 bottom-0.5 h-2 w-2 rounded-full border border-[#0f1015] bg-emerald-400" />
          </div>
        </div>

        {/* Hero Left Content + Play Now + + + Centered Dots */}
        {activeHero && !query.trim() && (
          <div className="absolute inset-x-0 bottom-0 z-10 px-8 pb-4">
            <div className="max-w-sm space-y-2.5 pb-4">
              <h1 className="text-3xl font-light tracking-tight text-white sm:text-4xl">
                {activeHero.title}
              </h1>
              <p className="line-clamp-3 text-xs font-light leading-relaxed text-zinc-300/75">
                {activeHero.overview}
              </p>

              <div className="flex items-center gap-4 pt-2.5">
                <Link
                  href={`/movie/${activeHero.id}`}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-[#7c3aed] px-8 py-3 text-xs font-normal text-white shadow-[0_8px_28px_rgba(124,58,237,0.55)] transition hover:bg-[#6d28d9]"
                >
                  <span className="text-[10px]">▶</span>
                  <span>Play Now</span>
                </Link>

                <button
                  type="button"
                  onClick={() => toggleWatchlist(activeHero)}
                  title={isSaved(activeHero.id) ? "Remove from My List" : "Add to My List"}
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border text-sm transition ${
                    isSaved(activeHero.id)
                      ? "border-white bg-white text-zinc-950"
                      : "border-white/50 text-white/90 hover:border-white hover:text-white"
                  }`}
                >
                  {isSaved(activeHero.id) ? "✓" : "+"}
                </button>
              </div>
            </div>

            {/* Centered Pagination Dots (red active dot) */}
            <div className="flex items-center justify-center gap-2">
              {heroMovies.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => goToSlide(idx)}
                  className={`h-2 w-2 cursor-pointer rounded-full transition ${
                    idx === heroIndex
                      ? "bg-[#8b5cf6]"
                      : "border border-white/45 bg-transparent"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Lower Section */}
      <div
        className={`relative flex min-h-0 flex-1 flex-col px-8 ${
          isSearching ? "pt-6 pb-10" : "justify-center gap-6 pt-2 pb-5"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,rgba(139,92,246,0.16),transparent_70%)]"
        />
        {isLoading ? (
          <div className="relative z-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className={`glass-card animate-pulse rounded-2xl ${
                  isSearching ? "aspect-[2/3]" : "h-32 sm:h-36"
                }`}
              />
            ))}
          </div>
        ) : isSearching ? (
          <section className="relative z-10 flex flex-1 flex-col gap-5">
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl font-bold tracking-tight text-white">
                Results for &ldquo;{query.trim()}&rdquo;
              </h2>
              <span className="text-sm font-medium text-zinc-400">
                ({movies.length} found)
              </span>
            </div>
            {movies.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center text-sm text-zinc-400">
                No results found. Try another movie or series title.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {movies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>
            )}
          </section>
        ) : (
          <section id="continue-watching" className="relative z-10 flex flex-col gap-3">
            <h2 className="shrink-0 text-base font-bold tracking-tight text-white">
              Continue Watching
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-y-4">
              {continueMovies.map((movie, idx) => (
                <div
                  key={movie.id}
                  className="h-32 w-[47%] sm:h-36 lg:w-[21%]"
                >
                  <MovieCard
                    movie={movie}
                    compact
                    progress={idx < 4 ? [68, 42, 82, 35][idx] : [55, 25, 90, 48][idx - 4]}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
