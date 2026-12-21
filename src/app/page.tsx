import { Suspense } from "react";
import { MovieExplorer } from "@/components/MovieExplorer";
import { getDiscoverMovies, HERO_FEATURED, POPULAR_GENRES } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { movies, isDemo } = await getDiscoverMovies();

  const heroFeatured = isDemo ? HERO_FEATURED : movies.slice(0, 5);
  const initialMovies = isDemo ? movies : movies.slice(5, 13);

  return (
    <Suspense fallback={null}>
      <MovieExplorer
        initialMovies={initialMovies}
        heroFeatured={heroFeatured}
        initialIsDemo={isDemo}
        genres={POPULAR_GENRES}
      />
    </Suspense>
  );
}
