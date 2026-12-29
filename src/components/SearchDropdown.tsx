"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SearchDropdownSkeleton } from "@/components/Skeletons";
import type { Movie } from "@/types/movie";

interface SearchDropdownProps {
  query: string;
  isOpen: boolean;
  onClose: () => void;
  onViewAll: () => void;
}

/** Live compact dropdown showing top 5 matching movies under the search input. */
export function SearchDropdown({
  query,
  isOpen,
  onClose,
  onViewAll,
}: SearchDropdownProps) {
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  const trimmed = query.trim();

  useEffect(() => {
    if (!trimmed) {
      setResults([]);
      return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/movies/search?q=${encodeURIComponent(trimmed)}`);
        if (res.ok && !cancelled) {
          const data = (await res.json()) as { movies: Movie[] };
          setResults(data.movies.slice(0, 5));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [trimmed]);

  if (!isOpen || !trimmed) return null;

  return (
    <div className="absolute top-full right-0 left-0 z-[120] mt-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10]/95 shadow-2xl backdrop-blur-xl">
      {loading ? (
        <SearchDropdownSkeleton />
      ) : results.length === 0 ? (
        <div className="px-4 py-3 text-xs text-zinc-400">No matches found</div>
      ) : (
        <ul className="divide-y divide-white/[0.06]">
          {results.map((movie) => {
            const poster = movie.poster_path
              ? movie.poster_path.startsWith("http")
                ? movie.poster_path
                : `https://image.tmdb.org/t/p/w92${movie.poster_path}`
              : null;
            const href =
              movie.media_type === "person"
                ? `/person/${movie.id}`
                : movie.media_type === "tv"
                  ? `/movie/${movie.id}?type=tv`
                  : `/movie/${movie.id}`;

            return (
              <li key={movie.id}>
                <Link
                  href={href}
                  onClick={onClose}
                  className="flex items-center gap-3 px-3.5 py-2.5 transition hover:bg-white/[0.06]"
                >
                  <div className="relative h-11 w-8 shrink-0 overflow-hidden rounded-md bg-zinc-800">
                    {poster ? (
                      <Image
                        src={poster}
                        alt={movie.title}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[9px] text-zinc-500">
                        N/A
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-white">
                      {movie.title}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2 text-[10px] text-zinc-400">
                      {movie.media_type === "person" ? (
                        <span className="text-[#a78bfa]">Actor · {movie.overview}</span>
                      ) : (
                        <>
                          {movie.release_date && <span>{movie.release_date.slice(0, 4)}</span>}
                          <span className="text-amber-300">★ {movie.vote_average.toFixed(1)}</span>
                        </>
                      )}
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      <button
        type="button"
        onClick={onViewAll}
        className="flex w-full cursor-pointer items-center justify-between border-t border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-left text-[11px] font-medium text-[#a78bfa] transition hover:bg-[#8b5cf6]/15 hover:text-white"
      >
        <span className="truncate">See all results for &ldquo;{trimmed}&rdquo;</span>
        <span>→</span>
      </button>
    </div>
  );
}
