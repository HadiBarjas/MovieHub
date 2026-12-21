import { MovieExplorer } from "@/components/MovieExplorer";
import { getDiscoverMovies, POPULAR_GENRES } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { movies, isDemo } = await getDiscoverMovies();

  return (
    <MovieExplorer
      initialMovies={movies}
      initialIsDemo={isDemo}
      genres={POPULAR_GENRES}
    />
  );
}
