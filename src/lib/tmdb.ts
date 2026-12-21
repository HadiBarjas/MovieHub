import type { CastMember, Genre, Movie, MovieDetail } from "@/types/movie";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

export const POPULAR_GENRES: Genre[] = [
  { id: 28, name: "Action" },
  { id: 878, name: "Sci-Fi" },
  { id: 18, name: "Drama" },
  { id: 53, name: "Thriller" },
  { id: 35, name: "Comedy" },
  { id: 12, name: "Adventure" },
];

const DEMO_MOVIES: Movie[] = [
  {
    id: 157336,
    title: "Interstellar",
    overview:
      "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel.",
    poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop_path: "/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    release_date: "2014-11-05",
    vote_average: 8.4,
    genre_ids: [12, 18, 878],
  },
  {
    id: 335984,
    title: "Blade Runner 2049",
    overview:
      "Thirty years after the events of the first film, a new blade runner unearths a long-buried secret that has the potential to plunge society into chaos.",
    poster_path: "/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    backdrop_path: "/ilRyazdMJwN05exqhwK4tMKBYZs.jpg",
    release_date: "2017-10-04",
    vote_average: 7.6,
    genre_ids: [878, 18],
  },
  {
    id: 27205,
    title: "Inception",
    overview:
      "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life.",
    poster_path: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    backdrop_path: "/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    release_date: "2010-07-15",
    vote_average: 8.4,
    genre_ids: [28, 878, 12],
  },
  {
    id: 438631,
    title: "Dune",
    overview:
      "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe.",
    poster_path: "/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    backdrop_path: "/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg",
    release_date: "2021-09-15",
    vote_average: 7.8,
    genre_ids: [878, 12],
  },
  {
    id: 155,
    title: "The Dark Knight",
    overview:
      "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, he sets out to dismantle the remaining criminal organizations.",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg",
    release_date: "2008-07-16",
    vote_average: 8.5,
    genre_ids: [18, 28, 53],
  },
  {
    id: 603,
    title: "The Matrix",
    overview:
      "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers.",
    poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdrop_path: "/l4QHerTSbMI7qgvasqxP36pqjN6.jpg",
    release_date: "1999-03-31",
    vote_average: 8.2,
    genre_ids: [28, 878],
  },
];

export function hasTmdbKey(): boolean {
  const key = process.env.TMDB_API_KEY?.trim();
  return Boolean(key && key !== "your_tmdb_api_key_here");
}

async function fetchTmdb<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const apiKey = process.env.TMDB_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("Missing TMDB_API_KEY");
  }

  const url = new URL(`${TMDB_BASE_URL}${path}`);
  url.searchParams.set("api_key", apiKey);
  url.searchParams.set("language", "en-US");
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, v);
  }

  const res = await fetch(url.toString(), { next: { revalidate: 300 } });
  if (!res.ok) {
    throw new Error(`TMDB error: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

/** Returns trending movies or genre-filtered movies from TMDB (with demo fallback). */
export async function getDiscoverMovies(genreId?: number): Promise<{
  movies: Movie[];
  isDemo: boolean;
}> {
  if (!hasTmdbKey()) {
    const filtered = genreId
      ? DEMO_MOVIES.filter((m) => m.genre_ids?.includes(genreId))
      : DEMO_MOVIES;
    return { movies: filtered, isDemo: true };
  }

  try {
    const data = genreId
      ? await fetchTmdb<{ results: Movie[] }>("/discover/movie", {
          with_genres: String(genreId),
          sort_by: "popularity.desc",
        })
      : await fetchTmdb<{ results: Movie[] }>("/trending/movie/week");
    return { movies: data.results.slice(0, 16), isDemo: false };
  } catch {
    return { movies: DEMO_MOVIES, isDemo: true };
  }
}

/** Searches movies by title via TMDB on the server (or demo fallback). */
export async function searchMovies(query: string): Promise<{
  movies: Movie[];
  isDemo: boolean;
}> {
  const trimmed = query.trim();
  if (!trimmed) {
    return getDiscoverMovies();
  }

  if (!hasTmdbKey()) {
    const lower = trimmed.toLowerCase();
    const filtered = DEMO_MOVIES.filter((m) => m.title.toLowerCase().includes(lower));
    return { movies: filtered, isDemo: true };
  }

  try {
    const data = await fetchTmdb<{ results: Movie[] }>("/search/movie", {
      query: trimmed,
      include_adult: "false",
    });
    return { movies: data.results.slice(0, 16), isDemo: false };
  } catch {
    return { movies: [], isDemo: true };
  }
}

/** Fetches full movie details, top cast, and similar titles from TMDB. */
export async function getMovieDetails(id: number): Promise<MovieDetail | null> {
  if (!hasTmdbKey()) {
    const found = DEMO_MOVIES.find((m) => m.id === id) ?? DEMO_MOVIES[0];
    if (!found) return null;
    return {
      ...found,
      runtime: 148,
      tagline: "Connect TMDB_API_KEY in .env.local for live data from thousands of films.",
      genres: POPULAR_GENRES.filter((g) => found.genre_ids?.includes(g.id)),
      cast: [],
      similar: DEMO_MOVIES.filter((m) => m.id !== found.id).slice(0, 4),
    };
  }

  try {
    const data = await fetchTmdb<
      Movie & {
        runtime: number | null;
        tagline: string;
        genres: Genre[];
        credits?: { cast: CastMember[] };
        similar?: { results: Movie[] };
      }
    >(`/movie/${id}`, { append_to_response: "credits,similar" });

    return {
      ...data,
      cast: data.credits?.cast?.slice(0, 8) ?? [],
      similar: data.similar?.results?.slice(0, 4) ?? [],
    };
  } catch {
    return null;
  }
}
