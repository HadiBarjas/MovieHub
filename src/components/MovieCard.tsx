"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { useWatchlist } from "@/context/WatchlistContext";
import type { Movie } from "@/types/movie";

/** Extracts the most vibrant dominant RGB triplet ("r, g, b") from a loaded image. */
function extractDominantRgb(img: HTMLImageElement): string | null {
  try {
    const canvas = document.createElement("canvas");
    const size = 16;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    ctx.drawImage(img, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    let bestR = 139;
    let bestG = 92;
    let bestB = 246;
    let bestScore = -1;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const brightness = (r + g + b) / 3;
      const saturation = max === 0 ? 0 : (max - min) / max;

      // Prefer vivid, mid-bright colors over pure black/white
      if (brightness < 35 || brightness > 235) continue;
      const score = saturation * 2 + (brightness / 255) * 0.4;
      if (score > bestScore) {
        bestScore = score;
        bestR = r;
        bestG = g;
        bestB = b;
      }
    }

    return `${bestR}, ${bestG}, ${bestB}`;
  } catch {
    return null;
  }
}

interface MovieCardProps {
  movie: Movie;
  compact?: boolean;
  progress?: number;
}

/** Glassmorphic movie card; supports clean artwork-only compact mode with optional progress bar. */
export function MovieCard({ movie, compact = false, progress }: MovieCardProps) {
  const { isSaved, toggleWatchlist } = useWatchlist();
  const [accentRgb, setAccentRgb] = useState<string | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const saved = isSaved(movie.id);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "TBA";
  const detailHref =
    movie.media_type === "tv" ? `/movie/${movie.id}?type=tv` : `/movie/${movie.id}`;
  const imagePath = compact ? movie.backdrop_path ?? movie.poster_path : movie.poster_path;
  const posterUrl = imagePath
    ? imagePath.startsWith("http")
      ? imagePath
      : `https://image.tmdb.org/t/p/w500${imagePath}`
    : null;

  if (compact) {
    return (
      <article className="group relative h-full overflow-hidden rounded-2xl bg-zinc-900 shadow-lg shadow-black/40">
        <Link href={detailHref} prefetch={false} className="relative block h-full w-full">
          {posterUrl ? (
            <>
              {!imageLoaded && <div className="skeleton-box absolute inset-0 rounded-none" />}
              <Image
                src={posterUrl}
                alt={movie.title}
                fill
                sizes="25vw"
                className={`object-cover object-[50%_22%] transition-opacity duration-300 ${
                  imageLoaded ? "opacity-100" : "opacity-0"
                }`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageLoaded(true)}
              />
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-zinc-500">
              {movie.title}
            </div>
          )}
          <div className="compact-overlay absolute inset-0 flex items-end bg-gradient-to-t from-black/85 via-black/20 to-transparent px-3 pb-3 transition duration-200 group-hover:from-black/95 group-hover:via-black/45">
            <p className="truncate text-xs font-semibold text-white">{movie.title}</p>
          </div>
          {typeof progress === "number" && (
            <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
              <div
                className="h-full bg-[#8b5cf6]"
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </Link>
      </article>
    );
  }

  const cardStyle = accentRgb
    ? ({ "--card-accent": accentRgb } as CSSProperties)
    : undefined;

  return (
    <article
      style={cardStyle}
      className="glass-card movie-card-dynamic group relative flex flex-col overflow-hidden rounded-2xl transition duration-200"
    >
      <Link href={detailHref} prefetch={false} className="relative aspect-[2/3] w-full shrink-0 overflow-hidden bg-zinc-900">
        {posterUrl ? (
          <>
            {!imageLoaded && <div className="skeleton-box absolute inset-0 rounded-none" />}
            <Image
              src={posterUrl}
              alt={movie.title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className={`object-cover transition-opacity duration-300 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={(e) => {
                setImageLoaded(true);
                const rgb = extractDominantRgb(e.currentTarget);
                if (rgb) setAccentRgb(rgb);
              }}
              onError={() => setImageLoaded(true)}
            />
          </>
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-zinc-500">
            No Poster
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070c] via-transparent to-transparent opacity-80" />
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 text-xs font-medium text-amber-300">
          ★ {movie.vote_average.toFixed(1)}
        </span>
      </Link>

      <button
        type="button"
        onClick={() => toggleWatchlist(movie)}
        aria-label={saved ? "Remove from My List" : "Add to My List"}
        title={saved ? "Remove from My List" : "Add to My List"}
        className={`absolute top-3 right-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border text-sm font-medium transition ${
          saved
            ? "border-white bg-white text-zinc-950"
            : "border-white/25 bg-black/75 text-white hover:border-white/60"
        }`}
      >
        {saved ? "✓" : "+"}
      </button>

      <Link href={detailHref} prefetch={false} className="flex flex-1 flex-col justify-between p-4">
        <div className="space-y-1">
          <h3 className="movie-card-title line-clamp-1 text-base font-semibold text-white transition">
            {movie.title}
          </h3>
          <p className="line-clamp-2 text-xs leading-relaxed text-zinc-400">
            {movie.overview || "No description available."}
          </p>
        </div>
        <div className="mt-3 text-[11px] text-zinc-500">
          <span>{year}</span>
        </div>
      </Link>
    </article>
  );
}
