import { DiscoverExplorer } from "@/components/DiscoverExplorer";
import { getDiscoverMovies, POPULAR_GENRES } from "@/lib/tmdb";

export const dynamic = "force-dynamic";

export default async function DiscoverPage() {
  const { movies } = await getDiscoverMovies();

  return <DiscoverExplorer initialMovies={movies} genres={POPULAR_GENRES} />;
}
