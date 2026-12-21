import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MovieCard } from "@/components/MovieCard";
import { WatchlistButton } from "@/components/WatchlistButton";
import { getMovieDetails } from "@/lib/tmdb";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export default async function MovieDetailPage({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = Number(id);
  if (Number.isNaN(movieId)) {
    notFound();
  }

  const movie = await getMovieDetails(movieId);
  if (!movie) {
    notFound();
  }

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <div className="relative">
      {/* Backdrop Hero */}
      <section className="aurora-hero relative overflow-hidden border-b border-white/10">
        {backdropUrl && (
          <Image
            src={backdropUrl}
            alt={movie.title}
            fill
            priority
            className="object-cover opacity-20 blur-[2px]"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070c] via-[#07070c]/80 to-[#07070c]/40" />

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-zinc-300 backdrop-blur transition hover:border-white/30 hover:text-white"
          >
            ← Back to Discover
          </Link>

          <div className="grid gap-8 md:grid-cols-[260px_1fr] md:items-start">
            <div className="glass-card relative aspect-[2/3] w-56 overflow-hidden rounded-2xl md:w-full">
              {posterUrl ? (
                <Image
                  src={posterUrl}
                  alt={movie.title}
                  fill
                  priority
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-zinc-500">
                  No Poster
                </div>
              )}
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300">
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-semibold text-amber-300">
                    ★ {movie.vote_average.toFixed(1)}
                  </span>
                  {movie.release_date && (
                    <span>{movie.release_date.slice(0, 4)}</span>
                  )}
                  {movie.runtime && <span>{movie.runtime} min</span>}
                </div>

                <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {movie.title}
                </h1>

                {movie.tagline && (
                  <p className="text-sm italic text-rose-200/80">{movie.tagline}</p>
                )}
              </div>

              {movie.genres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              <p className="max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {movie.overview || "No overview available."}
              </p>

              <div>
                <WatchlistButton movie={movie} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cast & Similar Movies */}
      <section className="aurora-section mx-auto max-w-6xl space-y-14 px-4 py-14 sm:px-6">
        {movie.cast.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-white">Top Cast</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {movie.cast.map((person) => (
                <div key={person.id} className="glass-card rounded-2xl p-4">
                  <p className="truncate text-sm font-semibold text-white">
                    {person.name}
                  </p>
                  <p className="mt-1 truncate text-xs text-zinc-400">
                    {person.character}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {movie.similar.length > 0 && (
          <div className="space-y-5">
            <h2 className="text-xl font-bold text-white">Similar Movies</h2>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {movie.similar.map((item) => (
                <MovieCard key={item.id} movie={item} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
