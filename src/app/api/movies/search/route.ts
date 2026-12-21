import { NextRequest, NextResponse } from "next/server";
import { getDiscoverMovies, searchMovies } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  const genreParam = searchParams.get("genre");

  if (query.trim()) {
    const result = await searchMovies(query);
    return NextResponse.json(result);
  }

  const genreId = genreParam ? Number(genreParam) : undefined;
  const result = await getDiscoverMovies(
    genreId && !Number.isNaN(genreId) ? genreId : undefined,
  );
  return NextResponse.json(result);
}
