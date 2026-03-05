"use client";

import { useState, FormEvent } from "react";

interface SearchBarProps {
  onSearch: (imdbId: string) => void;
  isLoading: boolean;
}

export default function SearchBar({ onSearch, isLoading }: SearchBarProps) {
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim().toLowerCase();
    if (!trimmed) { setError("Please enter an IMDb ID."); return; }
    if (!/^tt\d{7,8}$/.test(trimmed)) {
      setError("Invalid format. Use tt followed by 7-8 digits (e.g., tt0133093)");
      return;
    }
    setError("");
    onSearch(trimmed);
  };

  const examples = ["tt0133093", "tt0111161", "tt0468569", "tt1375666"];

  return (
    <div className="w-full max-w-2xl mx-auto fade-up" style={{ animationDelay: "300ms" }}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 rounded-xl opacity-0 group-focus-within:opacity-60 transition-opacity duration-500 blur-sm" />
          <div className="relative flex items-center bg-[#1a1a24] border border-[#2a2a38] rounded-xl overflow-hidden">
            <div className="pl-4 pr-3 text-[#6b6b8a] flex-shrink-0">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="2" ry="2"/>
                <line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
              </svg>
            </div>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => { setInputValue(e.target.value); if (error) setError(""); }}
              placeholder="Enter IMDb ID  (e.g. tt0133093)"
              className="flex-1 bg-transparent py-4 text-[#e8e8f0] placeholder-[#6b6b8a] font-mono text-sm focus:outline-none"
              disabled={isLoading}
              autoComplete="off"
              spellCheck={false}
            />
            <button
              type="submit"
              disabled={isLoading}
              className="m-1.5 px-6 py-2.5 bg-[#f5c842] text-[#0a0a0f] font-semibold text-sm rounded-lg hover:bg-[#ff9f43] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 flex-shrink-0"
            >
              {isLoading ? (
                <><span className="w-4 h-4 border-2 border-[#0a0a0f] border-t-transparent rounded-full animate-spin" />Analyzing...</>
              ) : (
                <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>Analyze</>
              )}
            </button>
          </div>
        </div>
        {error && (
          <p className="mt-2 text-[#e84057] text-sm flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/></svg>
            {error}
          </p>
        )}
      </form>
      <div className="mt-4 flex items-center gap-2 flex-wrap justify-center">
        <span className="text-[#6b6b8a] text-xs">Try:</span>
        {examples.map((id) => (
          <button key={id} onClick={() => { setInputValue(id); setError(""); onSearch(id); }} disabled={isLoading}
            className="text-xs font-mono px-2.5 py-1 rounded-md border border-[#2a2a38] text-[#9090a8] hover:text-[#f5c842] hover:border-[#f5c842] transition-all duration-200 disabled:opacity-40">
            {id}
          </button>
        ))}
      </div>
    </div>
  );
}
