export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids?: number[];
  media_type?: "movie" | "tv" | "person";
}

export interface Genre {
  id: number;
  name: string;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export type DiscoverCategory = "trending" | "top_rated" | "now_playing" | "upcoming";

export interface MovieCollection {
  id: number;
  name: string;
  parts: Movie[];
}

export interface MovieDetail extends Movie {
  runtime: number | null;
  tagline: string;
  director?: string | null;
  genres: Genre[];
  cast: CastMember[];
  similar: Movie[];
  collection?: MovieCollection | null;
  trailerKey?: string | null;
}

export interface PersonDetail {
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  place_of_birth: string | null;
  profile_path: string | null;
  known_for_department: string;
  credits: Movie[];
}
