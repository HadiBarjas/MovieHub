import type {
  CastMember,
  DiscoverCategory,
  Genre,
  Movie,
  MovieCollection,
  MovieDetail,
  PersonDetail,
} from "@/types/movie";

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

export const HERO_FEATURED: Movie[] = [
  {
    id: 169,
    title: "Breaking Bad",
    overview:
      "Walter White, a struggling high school chemistry teacher diagnosed with terminal lung cancer, turns to a life of crime to secure his family's future.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/219/547904.jpg",
    release_date: "2008-01-20",
    vote_average: 9.2,
  },
  {
    id: 16420,
    title: "The Odyssey",
    overview:
      "An epic journey across uncharted seas, mythical islands, and perilous trials as a hero fights to find his way back home.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/404/1010486.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/54/137276.jpg",
    release_date: "1992-03-09",
    vote_average: 8.0,
  },
  {
    id: 41007,
    title: "Loki",
    overview:
      "The mercurial villain Loki resumes his role as the God of Mischief in a new series that takes place after the events of Avengers: Endgame.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/478/1195717.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/317/794815.jpg",
    release_date: "2021-06-09",
    vote_average: 8.1,
  },
  {
    id: 541,
    title: "Prison Break",
    overview:
      "Due to a political conspiracy, an innocent man is sent to death row and his only hope is his brother, who makes it his mission to deliberately get himself sent to the same prison.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/104/261034.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/219/547706.jpg",
    release_date: "2005-08-29",
    vote_average: 8.2,
  },
  {
    id: 34364,
    title: "John Wick",
    overview:
      "Explore the origin behind the hotel-for-assassins centerpiece of the John Wick universe through the eyes of a young Winston Scott.",
    poster_path: "https://static.tvmaze.com/uploads/images/original_untouched/474/1185464.jpg",
    backdrop_path: "https://static.tvmaze.com/uploads/images/original_untouched/395/988397.jpg",
    release_date: "2023-09-22",
    vote_average: 7.6,
  },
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
  {
    id: 872585,
    title: "Oppenheimer",
    overview:
      "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop_path: "/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg",
    release_date: "2023-07-19",
    vote_average: 8.1,
    genre_ids: [18, 36],
  },
  {
    id: 569094,
    title: "Spider-Man: Across the Spider-Verse",
    overview:
      "After reuniting with Gwen Stacy, Brooklyn's full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse.",
    poster_path: "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    backdrop_path: "/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    release_date: "2023-05-31",
    vote_average: 8.4,
    genre_ids: [16, 28, 12],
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

/** Returns trending movies or filtered movies (genre, year, minRating) from TMDB. */
export async function getDiscoverMovies(
  genreId?: number,
  year?: string,
  minRating?: number,
): Promise<{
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
    const hasFilters = Boolean(genreId || year || minRating);
    if (hasFilters) {
      const params: Record<string, string> = {
        sort_by: "popularity.desc",
      };
      if (genreId) params.with_genres = String(genreId);
      if (year) params.primary_release_year = year;
      if (minRating && minRating > 0) {
        params["vote_average.gte"] = String(minRating);
        params["vote_count.gte"] = "50";
      }
      const data = await fetchTmdb<{ results: Movie[] }>("/discover/movie", params);
      return { movies: data.results.slice(0, 16), isDemo: false };
    }

    const data = await fetchTmdb<{ results: Movie[] }>("/trending/movie/week");
    return { movies: data.results.slice(0, 16), isDemo: false };
  } catch {
    return { movies: DEMO_MOVIES, isDemo: true };
  }
}

interface TvMazeShow {
  id: number;
  name: string;
  summary?: string | null;
  image?: {
    medium?: string;
    original?: string;
  } | null;
  premiered?: string | null;
  rating?: {
    average?: number | null;
  } | null;
  genres?: string[];
  runtime?: number | null;
  _embedded?: {
    cast?: Array<{
      person?: { id: number; name: string; image?: { medium?: string } | null };
      character?: { name: string };
    }>;
  };
}

function stripHtml(html?: string | null): string {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, "").trim();
}

async function searchPublicCatalog(term: string): Promise<Movie[]> {
  try {
    const url = new URL("https://api.tvmaze.com/search/shows");
    url.searchParams.set("q", term);

    const res = await fetch(url.toString(), { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{ show: TvMazeShow }>;
    return data.slice(0, 16).map(({ show }) => ({
      id: show.id,
      title: show.name,
      overview: stripHtml(show.summary),
      poster_path: show.image?.original ?? show.image?.medium ?? null,
      backdrop_path: show.image?.original ?? null,
      release_date: show.premiered ?? "",
      vote_average: show.rating?.average ?? 7.5,
    }));
  } catch {
    return [];
  }
}

async function lookupPublicMovie(id: number): Promise<MovieDetail | null> {
  try {
    const res = await fetch(`https://api.tvmaze.com/shows/${id}?embed=cast`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const show = (await res.json()) as TvMazeShow;

    return {
      id: show.id,
      title: show.name,
      overview: stripHtml(show.summary),
      poster_path: show.image?.original ?? show.image?.medium ?? null,
      backdrop_path: show.image?.original ?? null,
      release_date: show.premiered ?? "",
      vote_average: show.rating?.average ?? 7.5,
      runtime: show.runtime ?? null,
      tagline: show.genres?.length ? show.genres.join(" • ") : "",
      genres: (show.genres ?? []).map((name, idx) => ({ id: idx + 1, name })),
      cast: (show._embedded?.cast ?? []).slice(0, 8).map((entry) => ({
        id: entry.person?.id ?? Math.random(),
        name: entry.person?.name ?? "Unknown",
        character: entry.character?.name ?? "",
        profile_path: entry.person?.image?.medium ?? null,
      })),
      similar: [],
    };
  } catch {
    return null;
  }
}

/** Searches movies by title via TMDB on the server (with live public catalog fallback). */
export async function searchMovies(query: string): Promise<{
  movies: Movie[];
  isDemo: boolean;
}> {
  const trimmed = query.trim();
  if (!trimmed) {
    return getDiscoverMovies();
  }

  if (!hasTmdbKey()) {
    const publicResults = await searchPublicCatalog(trimmed);
    if (publicResults.length > 0) {
      return { movies: publicResults, isDemo: true };
    }
    const lower = trimmed.toLowerCase();
    const filtered = DEMO_MOVIES.filter((m) => m.title.toLowerCase().includes(lower));
    return { movies: filtered, isDemo: true };
  }

  try {
    interface TmdbMultiItem {
      id: number;
      media_type?: string;
      title?: string;
      name?: string;
      overview?: string;
      known_for_department?: string;
      poster_path?: string | null;
      profile_path?: string | null;
      backdrop_path?: string | null;
      release_date?: string;
      first_air_date?: string;
      vote_average?: number;
      popularity?: number;
      genre_ids?: number[];
    }

    const data = await fetchTmdb<{ results: TmdbMultiItem[] }>("/search/multi", {
      query: trimmed,
      include_adult: "false",
    });

    const lower = trimmed.toLowerCase();
    const mapped: Movie[] = data.results
      .filter(
        (item) =>
          item.media_type === "movie" ||
          item.media_type === "tv" ||
          item.media_type === "person",
      )
      .map((item) => ({
        id: item.id,
        title: item.title ?? item.name ?? "Untitled",
        overview:
          item.media_type === "person"
            ? item.known_for_department ?? "Actor / Crew"
            : item.overview ?? "",
        poster_path:
          item.media_type === "person"
            ? item.profile_path ?? null
            : item.poster_path ?? null,
        backdrop_path: item.backdrop_path ?? null,
        release_date: item.release_date ?? item.first_air_date ?? "",
        vote_average: item.vote_average ?? 0,
        popularity: item.popularity ?? 0,
        genre_ids: item.genre_ids,
        media_type: (item.media_type === "tv"
          ? "tv"
          : item.media_type === "person"
            ? "person"
            : "movie") as "movie" | "tv" | "person",
      }))
      .sort((a, b) => {
        const aTitle = a.title.toLowerCase();
        const bTitle = b.title.toLowerCase();
        const aExact = aTitle === lower ? 2 : aTitle.startsWith(lower) ? 1 : 0;
        const bExact = bTitle === lower ? 2 : bTitle.startsWith(lower) ? 1 : 0;
        if (aExact !== bExact) return bExact - aExact;
        return b.popularity - a.popularity;
      })
      .slice(0, 16)
      .map(({ popularity: _p, ...movie }) => movie);

    return { movies: mapped, isDemo: false };
  } catch {
    return { movies: [], isDemo: true };
  }
}

/** Fetches full movie or TV show details and top cast from TMDB. */
export async function getMovieDetails(
  id: number,
  mediaType: "movie" | "tv" = "movie",
): Promise<MovieDetail | null> {
  if (!hasTmdbKey()) {
    const demoMatch = DEMO_MOVIES.find((m) => m.id === id);
    if (demoMatch) {
      return {
        ...demoMatch,
        runtime: 148,
        tagline: "",
        genres: POPULAR_GENRES.filter((g) => demoMatch.genre_ids?.includes(g.id)),
        cast: [],
        similar: DEMO_MOVIES.filter((m) => m.id !== demoMatch.id).slice(0, 4),
      };
    }
    return lookupPublicMovie(id);
  }

  try {
    const endpoint = mediaType === "tv" ? `/tv/${id}` : `/movie/${id}`;
    const data = await fetchTmdb<
      Partial<Movie> & {
        id: number;
        name?: string;
        first_air_date?: string;
        runtime?: number | null;
        episode_run_time?: number[];
        tagline?: string;
        genres?: Genre[];
        credits?: {
          cast: CastMember[];
          crew?: { job?: string; name?: string }[];
        };
        belongs_to_collection?: { id: number; name: string } | null;
        similar?: { results: Movie[] };
        videos?: { results: { key: string; site: string; type: string }[] };
      }
    >(endpoint, { append_to_response: "credits,similar,videos" });

    const vids = data.videos?.results ?? [];
    const trailer =
      vids.find((v) => v.site === "YouTube" && v.type === "Trailer") ??
      vids.find((v) => v.site === "YouTube" && v.type === "Teaser") ??
      vids.find((v) => v.site === "YouTube");

    const director =
      data.credits?.crew?.find((c) => c.job === "Director")?.name ?? null;

    let collection: MovieCollection | null = null;
    if (data.belongs_to_collection?.id && mediaType === "movie") {
      try {
        const colData = await fetchTmdb<{
          id: number;
          name: string;
          parts: Movie[];
        }>(`/collection/${data.belongs_to_collection.id}`);
        collection = {
          id: colData.id,
          name: colData.name,
          parts: colData.parts.filter((p) => p.id !== data.id).slice(0, 4),
        };
      } catch {
        collection = null;
      }
    }

    return {
      id: data.id,
      title: data.title ?? data.name ?? "Untitled",
      overview: data.overview ?? "",
      poster_path: data.poster_path ?? null,
      backdrop_path: data.backdrop_path ?? null,
      release_date: data.release_date ?? data.first_air_date ?? "",
      vote_average: data.vote_average ?? 0,
      media_type: mediaType,
      runtime: data.runtime ?? data.episode_run_time?.[0] ?? null,
      tagline: data.tagline ?? "",
      director,
      genres: data.genres ?? [],
      cast: data.credits?.cast?.slice(0, 8) ?? [],
      similar: data.similar?.results?.slice(0, 4) ?? [],
      collection,
      trailerKey: trailer?.key ?? null,
    };
  } catch {
    return null;
  }
}

/** Fetches full actor/person bio and their known movies/shows from TMDB. */
export async function getPersonDetails(id: number): Promise<PersonDetail | null> {
  if (!hasTmdbKey()) return null;

  try {
    const data = await fetchTmdb<{
      id: number;
      name: string;
      biography?: string;
      birthday?: string | null;
      place_of_birth?: string | null;
      profile_path?: string | null;
      known_for_department?: string;
      combined_credits?: {
        cast?: (Movie & { popularity?: number })[];
      };
    }>(`/person/${id}`, { append_to_response: "combined_credits" });

    const seen = new Set<number>();
    const credits: Movie[] = (data.combined_credits?.cast ?? [])
      .filter((item) => {
        if (seen.has(item.id)) return false;
        seen.add(item.id);
        return Boolean(item.poster_path);
      })
      .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
      .slice(0, 12)
      .map((item) => ({
        id: item.id,
        title: item.title ?? (item as unknown as { name?: string }).name ?? "Untitled",
        overview: item.overview ?? "",
        poster_path: item.poster_path ?? null,
        backdrop_path: item.backdrop_path ?? null,
        release_date:
          item.release_date ??
          (item as unknown as { first_air_date?: string }).first_air_date ??
          "",
        vote_average: item.vote_average ?? 0,
        media_type: item.media_type === "tv" ? "tv" : "movie",
      }));

    return {
      id: data.id,
      name: data.name,
      biography: data.biography ?? "",
      birthday: data.birthday ?? null,
      place_of_birth: data.place_of_birth ?? null,
      profile_path: data.profile_path ?? null,
      known_for_department: data.known_for_department ?? "Acting",
      credits,
    };
  } catch {
    return null;
  }
}

/** Fetches curated TMDB lists (Trending, Top Rated, Now Playing, Upcoming). */
export async function getMoviesByCategory(
  category: DiscoverCategory,
): Promise<{ movies: Movie[]; isDemo: boolean }> {
  if (category === "trending") {
    return getDiscoverMovies();
  }

  if (!hasTmdbKey()) {
    return { movies: DEMO_MOVIES, isDemo: true };
  }

  const endpointMap: Record<Exclude<DiscoverCategory, "trending">, string> = {
    top_rated: "/movie/top_rated",
    now_playing: "/movie/now_playing",
    upcoming: "/movie/upcoming",
  };

  try {
    const data = await fetchTmdb<{ results: Movie[] }>(endpointMap[category], {
      page: "1",
    });
    return { movies: data.results.slice(0, 16), isDemo: false };
  } catch {
    return { movies: DEMO_MOVIES, isDemo: true };
  }
}
