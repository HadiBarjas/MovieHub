"use client";

import Image from "next/image";
import Link from "next/link";
import { useWatchlist } from "@/context/WatchlistContext";
import type { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
}

/** Glassmorphic movie card with poster, rating, year, and watchlist toggle. */
export function MovieCard({ movie }: MovieCardProps) {
  const { isSaved, toggleWatchlist } = useWatchlist();
  const saved = isSaved(movie.id);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "TBA";
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <article className="glass-card group relative flex flex-col overflow-hidden rounded-2xl">
      <Link href={`/movie/${movie.id}`} className="relative aspect-[2/3] w-full overflow-hidden bg-zinc-900">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={movie.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-zinc-500">
            No Poster
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070c] via-transparent to-transparent opacity-80" />
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-xs font-medium text-amber-300 backdrop-blur-md">
          ★ {movie.vote_average.toFixed(1)}
        </span>
      </Link>

      <button
        type="button"
        onClick={() => toggleWatchlist(movie)}
        aria-label={saved ? "Remove from watchlist" : "Add to watchlist"}
        className={`absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${
          saved
            ? "border-rose-400/60 bg-rose-500/25 text-rose-300"
            : "border-white/15 bg-black/55 text-zinc-300 hover:border-white/30 hover:text-white"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill={saved ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="2"
          className="h-4 w-4"
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      </button>

      <div className="flex flex-1 flex-col justify-between p-4">
        <Link href={`/movie/${movie.id}`} className="block space-y-1">
          <h3 className="line-clamp-1 text-base font-semibold text-white transition group-hover:text-rose-200">
            {movie.title}
          </h3>
          <p className="line-clamp-2 text-xs leading-relaxed text-zinc-400">
            {movie.overview || "No description available."}
          </p>
        </Link>
        <div className="mt-3 flex items-center justify-between text-[11px] text-zinc-500">
          <span>{year}</span>
          <Link href={`/movie/${movie.id}`} className="text-zinc-300 hover:text-white">
            Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
