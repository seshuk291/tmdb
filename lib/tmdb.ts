const API_KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY || "YOUR_TMDB_API_KEY";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE = "https://image.tmdb.org/t/p";

async function fetchFromTMDB<T>(endpoint: string): Promise<T> {
  const url = `${BASE_URL}${endpoint}${endpoint.includes("?") ? "&" : "?"}api_key=${API_KEY}&language=en-US`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export function getImageUrl(path: string | null, size: string = "w500"): string {
  if (!path) return "https://via.placeholder.com/500x750?text=No+Image";
  return `${IMAGE_BASE}/${size}${path}`;
}

export function getBackdropUrl(path: string | null, size: string = "w1280"): string {
  if (!path) return "https://via.placeholder.com/1280x720?text=No+Image";
  return `${IMAGE_BASE}/${size}${path}`;
}

export async function getPopularMovies(page = 1) {
  return fetchFromTMDB<import("@/types/movie").MovieListResponse>(
    `/movie/popular?page=${page}`
  );
}

export async function getTrendingMovies(timeWindow: "day" | "week" = "week") {
  return fetchFromTMDB<import("@/types/movie").MovieListResponse>(
    `/trending/movie/${timeWindow}`
  );
}

export async function getTopRatedMovies(page = 1) {
  return fetchFromTMDB<import("@/types/movie").MovieListResponse>(
    `/movie/top_rated?page=${page}`
  );
}

export async function getMovieDetails(id: number) {
  return fetchFromTMDB<import("@/types/movie").Movie>(
    `/movie/${id}?append_to_response=images`
  );
}

export async function searchMovies(query: string, page = 1) {
  return fetchFromTMDB<import("@/types/movie").MovieListResponse>(
    `/search/movie?query=${encodeURIComponent(query)}&page=${page}`
  );
}

export async function getMovieGenres() {
  return fetchFromTMDB<{ genres: import("@/types/movie").Genre[] }>(`/genre/movie/list`);
}
