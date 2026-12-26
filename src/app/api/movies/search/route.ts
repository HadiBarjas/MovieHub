import { NextRequest, NextResponse } from "next/server";
import { getDiscoverMovies, getMoviesByCategory, searchMovies } from "@/lib/tmdb";
import type { DiscoverCategory } from "@/types/movie";

const VALID_LISTS = new Set<DiscoverCategory>([
  "trending",
  "top_rated",
  "now_playing",
  "upcoming",
]);

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const genreParam = searchParams.get("genre");
  const yearParam = searchParams.get("year") ?? undefined;
  const ratingParam = searchParams.get("rating");
  const listParam = searchParams.get("list") as DiscoverCategory | null;

  if (query.trim()) {
    const result = await searchMovies(query);
    return NextResponse.json(result);
  }

  if (listParam && VALID_LISTS.has(listParam)) {
    const result = await getMoviesByCategory(listParam);
    return NextResponse.json(result);
  }

  const genreId = genreParam ? Number(genreParam) : undefined;
  const minRating = ratingParam ? Number(ratingParam) : undefined;
  const result = await getDiscoverMovies(
    genreId && !Number.isNaN(genreId) ? genreId : undefined,
    yearParam || undefined,
    minRating && !Number.isNaN(minRating) ? minRating : undefined,
  );
  return NextResponse.json(result);
}
