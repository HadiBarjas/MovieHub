"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { MovieCard } from "@/components/MovieCard";
import { SearchBar } from "@/components/SearchBar";
import { MovieGridSkeleton } from "@/components/Skeletons";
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
  const [draftQuery, setDraftQuery] = useState(urlQuery);
  const [submittedQuery, setSubmittedQuery] = useState(urlQuery);
  const [isLoading, setIsLoading] = useState(false);

  // Sync if user navigates via URL (e.g., Home link clears ?q=, or mobile search submits ?q=)
  useEffect(() => {
    setDraftQuery(urlQuery);
    setSubmittedQuery(urlQuery);
  }, [urlQuery]);
  const [heroIndex, setHeroIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [loadedHeroId, setLoadedHeroId] = useState<number | null>(null);

  const heroMovies = heroFeatured.slice(0, 5);
  const activeHero = heroMovies[heroIndex] ?? heroFeatured[0] ?? initialMovies[0];
  const prevHero = prevIndex !== null ? heroMovies[prevIndex] : null;

  const goToSlide = (nextIndex: number) => {
    if (nextIndex === heroIndex) return;
    setPrevIndex(heroIndex);
    setHeroIndex(nextIndex);
  };

  // Auto-rotate the 5 featured hero slides every 5 seconds (resets timer on manual click)
  useEffect(() => {
    if (heroMovies.length <= 1) return;
    const timer = setTimeout(() => {
      setPrevIndex(heroIndex);
      setHeroIndex((heroIndex + 1) % heroMovies.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [heroMovies.length, heroIndex]);

  // Fetch full results page ONLY when a query is submitted (Enter or "See all results")
  useEffect(() => {
    const trimmed = submittedQuery.trim();
    const targetUrl = trimmed ? `/?q=${encodeURIComponent(trimmed)}` : "/";
    if (window.location.pathname + window.location.search !== targetUrl) {
      window.history.replaceState(null, "", targetUrl);
    }

    if (!trimmed) return;

    let cancelled = false;
    const loadResults = async () => {
      setIsLoading(true);
      try {
        const params = new URLSearchParams({ q: trimmed });
        const res = await fetch(`/api/movies/search?${params.toString()}`);
        if (res.ok && !cancelled) {
          const data = (await res.json()) as { movies: Movie[] };
          setMovies(data.movies);
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };
    loadResults();

    return () => {
      cancelled = true;
    };
  }, [submittedQuery, initialMovies]);

  const getBackdropUrl = (movie?: Movie | null) =>
    movie?.backdrop_path
      ? movie.backdrop_path.startsWith("http")
        ? movie.backdrop_path
        : `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
      : null;

  const heroBackdrop = getBackdropUrl(activeHero);
  const prevBackdrop = getBackdropUrl(prevHero);

  const displayedMovies = submittedQuery.trim() ? movies : initialMovies;
  const continueMovies = displayedMovies.slice(0, 4);

  const isSearching = Boolean(submittedQuery.trim());

  return (
    <div
      className={`flex w-full flex-col bg-[#0f1015] ${
        isSearching ? "min-h-screen" : "lg:h-screen lg:overflow-hidden"
      }`}
    >
      {/* Upper Section: Full-Bleed Hero when browsing, compact Top Bar when searching */}
      <section
        className={`hero-section relative z-30 w-full shrink-0 ${
          isSearching ? "border-b border-white/10 pb-5" : "h-[52vh] min-h-[380px] lg:h-auto lg:flex-1"
        }`}
      >
        <div
          style={{
            maskImage: "linear-gradient(to bottom, black 68%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 68%, transparent 100%)",
          }}
          className="hero-backdrop-frame pointer-events-none absolute inset-0 overflow-hidden"
        >
        {!isSearching && prevBackdrop && prevHero && prevHero.id !== activeHero?.id && (
          <div
            key={`prev-${prevHero.id}`}
            className="absolute inset-0 overflow-hidden opacity-100"
          >
            <Image
              src={prevBackdrop}
              alt={prevHero.title}
              fill
              sizes="100vw"
              className="object-cover object-top"
            />
          </div>
        )}
        {!isSearching && heroBackdrop && (
          <div
            key={`active-${activeHero.id}`}
            className="hero-slide-in absolute inset-0 overflow-hidden"
          >
            {loadedHeroId !== activeHero.id && (
              <div className="skeleton-box absolute inset-0 rounded-none" />
            )}
            <Image
              src={heroBackdrop}
              alt=""
              fill
              priority
              sizes="100vw"
              className={`object-cover object-top transition-opacity duration-300 ${
                loadedHeroId === activeHero.id ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setLoadedHeroId(activeHero.id)}
              onError={() => setLoadedHeroId(activeHero.id)}
            />
          </div>
        )}

        {/* Smooth dark fade at bottom & left into #0f1015 */}

        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1015]/90 via-[#0f1015]/30 to-transparent" />
        </div>

        {/* Overlaid Top Bar (Desktop only — mobile uses the top Header) */}
        <div className="relative z-20 hidden items-center justify-between gap-4 px-8 pt-6 md:flex">
          <div className="min-w-0 flex-1 sm:max-w-sm">
            <SearchBar
              value={draftQuery}
              onChange={setDraftQuery}
              onSubmit={() => setSubmittedQuery(draftQuery.trim())}
              onClear={() => setSubmittedQuery("")}
            />
          </div>
        </div>

        {/* Hero Left Content + Play Now + + + Centered Dots */}
        {activeHero && !isSearching && (
          <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 sm:px-8">
            <div className="max-w-sm space-y-2 pb-4 sm:space-y-2.5">
              <h1 className="line-clamp-2 text-xl font-light tracking-tight text-white sm:text-3xl lg:text-4xl">
                {activeHero.title}
              </h1>
              <p className="line-clamp-2 text-xs font-light leading-relaxed text-zinc-300/75 sm:line-clamp-3">
                {activeHero.overview}
              </p>

              <div className="flex items-center gap-4 pt-2.5">
                <Link
                  href={`/movie/${activeHero.id}`}
                  className="inline-flex items-center gap-2.5 rounded-2xl bg-[#7c3aed] px-8 py-3 text-xs font-normal text-white shadow-[0_8px_28px_rgba(var(--accent-rgb),0.55)] transition hover:bg-[#6d28d9]"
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
        className={`relative flex min-h-0 flex-col px-4 sm:px-8 ${
          isSearching
            ? "flex-1 pt-6 pb-10"
            : "flex-1 justify-center gap-6 pt-3 pb-6 lg:flex-none lg:pt-2 lg:pb-7"
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[radial-gradient(ellipse_60%_70%_at_50%_100%,rgba(var(--accent-rgb),0.16),transparent_70%)]"
        />
        {isLoading ? (
          <div className="relative z-10">
            <MovieGridSkeleton count={8} compact={!isSearching} />
          </div>
        ) : isSearching ? (
          <section className="relative z-10 flex flex-1 flex-col gap-5">
            <div className="flex items-baseline gap-3">
              <h2 className="text-xl font-bold tracking-tight text-white">
                Results for &ldquo;{submittedQuery.trim()}&rdquo;
              </h2>
              <span className="text-sm font-medium text-zinc-400">
                ({displayedMovies.length} found)
              </span>
            </div>
            {displayedMovies.length === 0 ? (
              <div className="glass-card rounded-2xl p-12 text-center text-sm text-zinc-400">
                No results found. Try another movie or series title.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
                {displayedMovies.map((movie) => (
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
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {continueMovies.map((movie, idx) => (
                <div
                  key={movie.id}
                  className="h-32 sm:h-36"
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
