"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    router.push(`/cars?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full items-center gap-2 rounded-full border border-brand-700 bg-brand-800 p-2 shadow-cardHover ${className}`}
    >
      <svg viewBox="0 0 20 20" className="ml-2 h-5 w-5 flex-shrink-0 text-slate-400" fill="none">
        <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.8" />
        <path d="M17 17l-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by brand, model or city — e.g. Hyundai Creta, Mumbai"
        className="w-full flex-1 border-none bg-transparent py-2 text-sm font-medium text-slate-50 outline-none placeholder:text-slate-400"
      />
      <button type="submit" className="btn-primary shrink-0">
        Search Cars
      </button>
    </form>
  );
}
