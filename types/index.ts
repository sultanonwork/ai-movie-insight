// Movie data returned from OMDB API
export interface MovieData {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Released: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Writer: string;
  Actors: string;
  Plot: string;
  Language: string;
  Country: string;
  Awards: string;
  Poster: string;
  Ratings: { Source: string; Value: string }[];
  Metascore: string;
  imdbRating: string;
  imdbVotes: string;
  Type: string;
  BoxOffice?: string;
  Response: string;
  Error?: string;
}

export interface SentimentAnalysis {
  summary: string;
  sentiment: "positive" | "mixed" | "negative";
  sentimentScore: number; // 0-100
  highlights: string[];
  criticisms: string[];
  audienceProfile: string;
}

export interface MovieInsightResponse {
  movie: MovieData;
  sentiment: SentimentAnalysis;
}

export interface ApiError {
  error: string;
  details?: string;
}
