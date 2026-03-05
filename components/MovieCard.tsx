"use client";

import Image from "next/image";
import { MovieInsightResponse } from "@/types";
import SentimentBadge from "./SentimentBadge";

interface MovieCardProps {
  data: MovieInsightResponse;
}

export default function MovieCard({ data }: MovieCardProps) {
  const { movie, sentiment } = data;
  const castList = movie.Actors.split(",").map((a) => a.trim());
  const genres = movie.Genre.split(",").map((g) => g.trim());
  const hasPoster = movie.Poster && movie.Poster !== "N/A";

  return (
    <div className="w-full max-w-5xl mx-auto mt-10 fade-up">
      <div className="bg-[#12121a] border border-[#2a2a38] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="md:col-span-1 relative">
            {hasPoster ? (
              <div className="relative aspect-[2/3] w-full">
                <Image
                  src={movie.Poster}
                  alt={`${movie.Title} poster`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] via-transparent to-transparent md:bg-gradient-to-r" />
              </div>
            ) : (
              <div className="aspect-[2/3] w-full bg-[#1a1a24] flex items-center justify-center">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#2a2a38" strokeWidth="1">
                  <rect x="2" y="2" width="20" height="20" rx="2"/><circle cx="12" cy="10" r="3"/>
                  <path d="M6 22v-2a4 4 0 0 1 8 0v2"/>
                </svg>
              </div>
            )}
          </div>

          <div className="md:col-span-2 p-6 md:p-8 flex flex-col gap-4">
            <div>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-[#e8e8f0] leading-tight">
                {movie.Title}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <span className="text-[#9090a8] font-mono text-sm">{movie.Year}</span>
                <span className="text-[#2a2a38]">·</span>
                <span className="text-[#9090a8] text-sm">{movie.Runtime}</span>
                <span className="text-[#2a2a38]">·</span>
                <span className="text-[#9090a8] text-sm">{movie.Rated}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {genres.map((g) => (
                <span key={g} className="px-3 py-1 rounded-full text-xs border border-[#2a2a38] text-[#9090a8] bg-[#1a1a24]">
                  {g}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="gold-shimmer font-display text-3xl font-bold">
                  {movie.imdbRating !== "N/A" ? movie.imdbRating : "—"}
                </span>
                <div>
                  <div className="text-[#6b6b8a] text-xs">/10 IMDb</div>
                  <div className="text-[#6b6b8a] text-xs">{parseInt(movie.imdbVotes || "0").toLocaleString()} votes</div>
                </div>
              </div>
              {movie.Metascore !== "N/A" && (
                <div className="px-3 py-2 rounded-lg bg-[#1a1a24] border border-[#2a2a38] text-center">
                  <div className="font-mono font-bold text-lg text-[#e8e8f0]">{movie.Metascore}</div>
                  <div className="text-[#6b6b8a] text-xs">Metascore</div>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-[#f5c842] text-xs font-semibold uppercase tracking-widest mb-2">Plot</h3>
              <p className="text-[#9090a8] text-sm leading-relaxed line-clamp-4">{movie.Plot}</p>
            </div>

            <div className="text-sm text-[#9090a8]">
              <span className="text-[#6b6b8a]">Directed by </span>
              <span className="text-[#e8e8f0]">{movie.Director}</span>
            </div>
          </div>
        </div>

        <div className="px-6 md:px-8 pb-6 border-t border-[#2a2a38] pt-5">
          <h3 className="text-[#f5c842] text-xs font-semibold uppercase tracking-widest mb-3">Cast</h3>
          <div className="flex flex-wrap gap-2">
            {castList.map((actor) => (
              <div key={actor} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1a1a24] border border-[#2a2a38]">
                <div className="w-6 h-6 rounded-full bg-[#2a2a38] flex items-center justify-center text-[#f5c842] text-xs font-bold">
                  {actor[0]}
                </div>
                <span className="text-[#e8e8f0] text-xs">{actor}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-[#12121a] border border-[#2a2a38] rounded-2xl p-6 md:p-8 fade-up" style={{ animationDelay: "200ms" }}>
        <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-5 h-5 rounded-full bg-[#f5c842] flex items-center justify-center">
                <span className="text-[#0a0a0f] text-xs font-bold">AI</span>
              </div>
              <h2 className="text-[#e8e8f0] font-display text-xl font-semibold">Audience Sentiment Analysis</h2>
            </div>
            <p className="text-[#6b6b8a] text-xs">Powered by Claude AI · Based on audience reception</p>
          </div>
          <SentimentBadge sentiment={sentiment.sentiment} score={sentiment.sentimentScore} />
        </div>

        <p className="text-[#9090a8] leading-relaxed mb-6">{sentiment.summary}</p>

        <div className="mb-6">
          <div className="flex justify-between text-xs text-[#6b6b8a] mb-1.5">
            <span>Sentiment Score</span>
            <span className="font-mono">{sentiment.sentimentScore}/100</span>
          </div>
          <div className="h-2 bg-[#1a1a24] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-1000"
              style={{
                width: `${sentiment.sentimentScore}%`,
                background: sentiment.sentiment === "positive" ? "#2ecc71"
                  : sentiment.sentiment === "mixed" ? "#ff9f43" : "#e84057",
              }}
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-[#1a1a24] rounded-xl p-4 border border-[#2a2a38]">
            <h4 className="text-[#2ecc71] text-xs font-semibold uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <span>✦</span> What Audiences Loved
            </h4>
            <ul className="space-y-2">
              {sentiment.highlights.map((h, i) => (
                <li key={i} className="text-[#9090a8] text-sm flex gap-2">
                  <span className="text-[#2ecc71] mt-0.5 flex-shrink-0">›</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#1a1a24] rounded-xl p-4 border border-[#2a2a38]">
            <h4 className="text-[#e84057] text-xs font-semibold uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <span>◆</span> Common Criticisms
            </h4>
            <ul className="space-y-2">
              {sentiment.criticisms.map((c, i) => (
                <li key={i} className="text-[#9090a8] text-sm flex gap-2">
                  <span className="text-[#e84057] mt-0.5 flex-shrink-0">›</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 p-4 bg-[#1a1a24] rounded-xl border border-[#2a2a38]">
          <h4 className="text-[#f5c842] text-xs font-semibold uppercase tracking-widest mb-2">Ideal Audience</h4>
          <p className="text-[#9090a8] text-sm">{sentiment.audienceProfile}</p>
        </div>
      </div>

      {movie.Awards && movie.Awards !== "N/A" && (
        <div className="mt-6 bg-[#12121a] border border-[#2a2a38] rounded-2xl p-5 flex items-center gap-4 fade-up" style={{ animationDelay: "300ms" }}>
          <div className="text-3xl">🏆</div>
          <div>
            <h4 className="text-[#f5c842] text-xs font-semibold uppercase tracking-widest mb-0.5">Awards</h4>
            <p className="text-[#9090a8] text-sm">{movie.Awards}</p>
          </div>
        </div>
      )}
    </div>
  );
}
