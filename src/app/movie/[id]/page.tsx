import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackButton } from "@/components/BackButton";
import { MovieCard } from "@/components/MovieCard";
import { RecentTracker } from "@/components/RecentTracker";
import { TrailerButton } from "@/components/TrailerButton";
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
      <section className="movie-detail-hero relative overflow-hidden bg-[#0f1015]">
        {backdropUrl && (
          <Image
            src={backdropUrl}
            alt={movie.title}
            fill
            priority
            loading="eager"
            sizes="100vw"
            className="object-cover object-[50%_20%] opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1015] via-[#0f1015]/75 to-[#0f1015]/40" />

        <div className="relative mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-8 sm:pt-8 sm:pb-12">
          <BackButton />

          <div className="grid gap-6 md:grid-cols-[240px_1fr] md:items-start md:gap-8">
            <div className="relative mx-auto aspect-[2/3] w-44 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl sm:w-52 md:mx-0 md:w-full">
              {posterUrl ? (
                <Image
                  src={posterUrl}
                  alt={movie.title}
                  fill
                  priority
                  loading="eager"
                  sizes="(max-width: 768px) 176px, 240px"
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
                  {movie.runtime && (
                    <span>• {movie.runtime} min</span>
                  )}
                  {movie.director && (
                    <span>• Directed by <strong className="font-semibold text-white">{movie.director}</strong></span>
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
                <WatchlistButton movie={movie}>
                  <TrailerButton trailerKey={movie.trailerKey} title={movie.title} />
                </WatchlistButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Actors & Similar Movies */}
      <section className="mx-auto max-w-6xl space-y-12 px-4 pt-4 pb-16 sm:px-8">
        {movie.cast.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">Actors</h2>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4">
              {movie.cast.map((person) => {
                const avatar = person.profile_path
                  ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
                  : null;
                return (
                  <Link
                    key={person.id}
                    href={`/person/${person.id}`}
                    className="glass-card flex items-center gap-3 rounded-2xl p-3 transition hover:border-[#8b5cf6]/50 sm:p-4"
                  >
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-zinc-800">
                      {avatar ? (
                        <Image
                          src={avatar}
                          alt={person.name}
                          fill
                          sizes="44px"
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-zinc-500">
                          {person.name.slice(0, 1)}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white sm:text-sm">
                        {person.name}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-zinc-400">
                        {person.character}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {movie.collection && movie.collection.parts.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">{movie.collection.name}</h2>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5">
              {movie.collection.parts.map((part) => (
                <MovieCard key={part.id} movie={part} />
              ))}
            </div>
          </div>
        )}

        {movie.similar.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">Similar Movies</h2>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-5">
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
