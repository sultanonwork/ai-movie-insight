import { NextRequest, NextResponse } from "next/server"
import { fetchMovieById, validateImdbId } from "@/lib/omdb"
import { generateSentimentAnalysis } from "@/lib/sentiment"
import { MovieInsightResponse, ApiError } from "@/types"

export async function GET(
  request: NextRequest,
): Promise<NextResponse<MovieInsightResponse | ApiError>> {
  const { searchParams } = new URL(request.url)
  const imdbId = searchParams.get("id")

  if (!imdbId) {
    return NextResponse.json(
      { error: "Missing IMDb ID. Please provide ?id=ttXXXXXXX" },
      { status: 400 },
    )
  }

  const trimmedId = imdbId.trim().toLowerCase()

  if (!validateImdbId(trimmedId)) {
    return NextResponse.json(
      {
        error:
          "Invalid IMDb ID format. Expected format: tt followed by 7-8 digits (e.g., tt0133093)",
      },
      { status: 400 },
    )
  }

  try {
    const movie = await fetchMovieById(trimmedId)

    const sentiment = await generateSentimentAnalysis(movie)

    return NextResponse.json({ movie, sentiment }, { status: 200 })
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "An unexpected error occurred"

    const isClientError =
      message.includes("not found") || message.includes("Invalid")

    return NextResponse.json(
      { error: message },
      { status: isClientError ? 404 : 500 },
    )
  }
}
