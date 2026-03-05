import { MovieData } from "@/types"

const OMDB_API_KEY = process.env.OMDB_API_KEY
const OMDB_BASE_URL = "https://www.omdbapi.com"

export function validateImdbId(id: string): boolean {
  return /^tt\d{7,8}$/.test(id.trim())
}

export async function fetchMovieById(imdbId: string): Promise<MovieData> {
  if (!OMDB_API_KEY) {
    throw new Error("OMDB_API_KEY is not configured in environment variables.")
  }

  const url = `${OMDB_BASE_URL}/?i=${encodeURIComponent(imdbId)}&plot=full&apikey=${OMDB_API_KEY}`

  const response = await fetch(url, { next: { revalidate: 3600 } }) // cache 1hr

  if (!response.ok) {
    throw new Error(`OMDB API request failed with status ${response.status}`)
  }

  const data: MovieData = await response.json()

  if (data.Response === "False") {
    throw new Error(data.Error || "Movie not found. Please check the IMDb ID.")
  }

  return data
}

export function getPrimaryRating(movie: MovieData): string {
  if (movie.imdbRating && movie.imdbRating !== "N/A") {
    return `${movie.imdbRating}/10`
  }
  return "N/A"
}
