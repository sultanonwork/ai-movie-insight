"use client"

import { useState } from "react"
import SearchBar from "@/components/SearchBar"
import MovieCard from "@/components/MovieCard"
import LoadingSkeleton from "@/components/LoadingSkeleton"
import { MovieInsightResponse, ApiError } from "@/types"

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<MovieInsightResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (imdbId: string) => {
    setIsLoading(true)
    setData(null)
    setError(null)

    try {
      const res = await fetch(`/api/movie?id=${encodeURIComponent(imdbId)}`)
      const json = await res.json()

      if (!res.ok) {
        const errJson = json as ApiError
        setError(errJson.error || "Something went wrong.")
      } else {
        setData(json as MovieInsightResponse)
      }
    } catch {
      setError("Network error. Please check your connection and try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] pb-20">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f5c842] opacity-[0.03] rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#e84057] opacity-[0.03] rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4">
        <header className="pt-16 pb-12 text-center">
          <div className="flex items-center justify-center gap-1 mb-6 fade-up">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className={`h-8 w-6 rounded-sm border border-[#2a2a38] ${i % 2 === 0 ? "bg-[#1a1a24]" : "bg-[#12121a]"}`}
              />
            ))}
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#e8e8f0] fade-up">
            Cine<span className="gold-shimmer">Insight</span>
          </h1>
          <p className="mt-3 text-[#6b6b8a] text-lg fade-up">
            AI-powered movie intelligence from any IMDb ID
          </p>
          <div className="mt-8">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </div>
        </header>

        {isLoading && <LoadingSkeleton />}

        {error && !isLoading && (
          <div className="max-w-xl mx-auto mt-8 p-5 bg-[#1a0a0f] border border-[#e84057]/30 rounded-2xl flex items-start gap-4 fade-up">
            <div className="w-8 h-8 rounded-full bg-[#e84057]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#e84057">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
            </div>
            <div>
              <h4 className="text-[#e84057] font-semibold text-sm mb-1">
                Error
              </h4>
              <p className="text-[#9090a8] text-sm">{error}</p>
            </div>
          </div>
        )}

        {data && !isLoading && <MovieCard data={data} />}

        {!isLoading && !data && !error && (
          <div className="text-center mt-16 fade-up">
            <div className="text-6xl mb-4">🎬</div>
            <p className="text-[#6b6b8a] text-sm">
              Enter an IMDb ID above to get started
            </p>
            <p className="text-[#2a2a38] text-xs mt-1">
              Example: tt0133093 (The Matrix)
            </p>
          </div>
        )}
      </div>

      <footer className="mt-20 text-center text-[#2a2a38] text-xs">
        Built with Next.js · OMDB API
      </footer>
    </main>
  )
}
