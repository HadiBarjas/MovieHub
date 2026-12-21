import Image from "next/image";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { RecentTracker } from "@/components/RecentTracker";
import { WatchlistButton } from "@/components/WatchlistButton";
import { getMovieDetails } from "@/lib/tmdb";

interface MoviePageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ type?: string }>;
}

export default async function MovieDetailPage({ params, searchParams }: MoviePageProps) {
  const { id } = await params;
  const { type } = await searchParams;
  const movieId = Number(id);
  if (Number.isNaN(movieId)) {
    notFound();
  }

  const mediaType = type === "tv" ? "tv" : "movie";
  const movie = await getMovieDetails(movieId, mediaType);
  if (!movie) {
    notFound();
  }

  const backdropUrl = movie.backdrop_path
    ? movie.backdrop_path.startsWith("http")
      ? movie.backdrop_path
      : `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;
  const posterUrl = movie.poster_path
    ? movie.poster_path.startsWith("http")
      ? movie.poster_path
      : `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  return (
    <div className="min-h-screen bg-[#0f1015]">
      <RecentTracker movie={movie} />
      {/* Backdrop Hero */}
      <section className="relative overflow-hidden">
        {backdropUrl && (
          <Image
            src={backdropUrl}
            alt={movie.title}
            fill
            priority
            className="object-cover object-[50%_20%] opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1015] via-[#0f1015]/75 to-[#0f1015]/40" />

        <div className="relative mx-auto max-w-6xl px-8 pt-8 pb-12">
          <BackButton />

          <div className="grid gap-8 md:grid-cols-[240px_1fr] md:items-start">
            <div className="relative aspect-[2/3] w-52 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl md:w-full">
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

            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-300">
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-semibold text-amber-300">
                    ★ {movie.vote_average.toFixed(1)}
                  </span>
                  {movie.release_date && (
                    <span>{movie.release_date.slice(0, 4)}</span>
                  )}
                </div>

                <h1 className="text-3xl font-light tracking-tight text-white sm:text-5xl">
                  {movie.title}
                </h1>

                {movie.tagline && (
                  <p className="text-xs italic text-zinc-400">{movie.tagline}</p>
                )}
              </div>

              {movie.genres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              <p className="max-w-2xl text-xs leading-relaxed text-zinc-300/85 sm:text-sm">
                {movie.overview || "No overview available."}
              </p>

              <div className="pt-1">
                <WatchlistButton movie={movie} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Actors */}
      <section className="mx-auto max-w-6xl space-y-12 px-8 pt-4 pb-16">
        {movie.cast.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">Actors</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {movie.cast.map((person) => (
                <div
                  key={person.id}
                  className="glass-card cursor-default select-text rounded-2xl p-4"
                >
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
      </section>
    </div>
  );
}
