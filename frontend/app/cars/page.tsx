"use client";

import { Suspense, useEffect, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { Car, CarListResponse } from "@/lib/types";
import CarCard from "@/components/CarCard";
import FilterSidebar, { EMPTY_FILTERS, Filters } from "@/components/FilterSidebar";
import SearchBar from "@/components/SearchBar";

const SORT_OPTIONS = [
  { value: "", label: "Recommended" },
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "year_desc", label: "Year: Newest First" },
  { value: "km_asc", label: "KM Driven: Low to High" },
];

function filtersFromParams(params: URLSearchParams): Filters {
  const split = (key: string) => (params.get(key) ? params.get(key)!.split(",") : []);
  return {
    brand: split("brand"),
    city: split("city"),
    fuelType: split("fuelType"),
    transmission: split("transmission"),
    bodyType: split("bodyType"),
    minPrice: params.get("minPrice") ? Number(params.get("minPrice")) : EMPTY_FILTERS.minPrice,
    maxPrice: params.get("maxPrice") ? Number(params.get("maxPrice")) : EMPTY_FILTERS.maxPrice,
  };
}

function buildQuery(filters: Filters, extra: Record<string, string>): string {
  const params = new URLSearchParams();
  if (filters.brand.length) params.set("brand", filters.brand.join(","));
  if (filters.city.length) params.set("city", filters.city.join(","));
  if (filters.fuelType.length) params.set("fuelType", filters.fuelType.join(","));
  if (filters.transmission.length) params.set("transmission", filters.transmission.join(","));
  if (filters.bodyType.length) params.set("bodyType", filters.bodyType.join(","));
  if (filters.minPrice > 0) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice < EMPTY_FILTERS.maxPrice) params.set("maxPrice", String(filters.maxPrice));
  Object.entries(extra).forEach(([k, v]) => {
    if (v) params.set(k, v);
  });
  return params.toString();
}

function CarsBrowseInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState<Filters>(() => filtersFromParams(searchParams));
  const [sort, setSort] = useState(searchParams.get("sort") || "");
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

  const [cars, setCars] = useState<Car[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [brands, setBrands] = useState<string[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  useEffect(() => {
    api
      .get<{ brands: string[]; cities: string[] }>("/cars/filters")
      .then((data) => {
        setBrands(data.brands);
        setCities(data.cities);
      })
      .catch(() => {});
  }, []);

  const fetchCars = useCallback(
    async (f: Filters, currentSort: string, currentQ: string, currentPage: number) => {
      setLoading(true);
      setError("");
      try {
        const qs = buildQuery(f, { sort: currentSort, q: currentQ, page: String(currentPage) });
        const data = await api.get<CarListResponse>(`/cars?${qs}`);
        setCars(data.cars);
        setTotal(data.total);
        setPages(data.pages);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load cars");
        setCars([]);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchCars(filters, sort, q, page);
    const qs = buildQuery(filters, { sort, q, page: page > 1 ? String(page) : "" });
    router.replace(`/cars${qs ? `?${qs}` : ""}`, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, sort, page]);

  function handleFiltersChange(next: Filters) {
    setFilters(next);
    setPage(1);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPage(1);
    fetchCars(filters, sort, q, 1);
  }

  return (
    <div className="container-page py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-black text-slate-50">Used Cars for Sale</h1>
        <p className="mt-1 text-sm font-semibold text-slate-400">
          {loading ? "Searching…" : `${total.toLocaleString("en-IN")} verified cars found`}
        </p>
      </div>

      <form onSubmit={handleSearchSubmit} className="mb-6">
        <div className="flex items-center gap-2 rounded-full border border-brand-700 bg-brand-800 p-2 shadow-card">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by brand, model or city"
            className="w-full flex-1 border-none bg-transparent py-2 pl-3 text-sm font-medium text-slate-50 outline-none placeholder:text-slate-400"
          />
          <button type="submit" className="btn-primary shrink-0">
            Search
          </button>
        </div>
      </form>

      <div className="mb-4 flex items-center justify-between gap-3 lg:hidden">
        <button onClick={() => setShowFiltersMobile((v) => !v)} className="btn-secondary">
          {showFiltersMobile ? "Hide Filters" : "Show Filters"}
        </button>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="input-field w-auto font-semibold"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-brand-800 text-slate-50">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
        <div className={`${showFiltersMobile ? "block" : "hidden"} lg:block`}>
          <FilterSidebar filters={filters} onChange={handleFiltersChange} brands={brands} cities={cities} />
        </div>

        <div>
          <div className="mb-4 hidden items-center justify-end lg:flex">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="input-field w-auto font-semibold"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} className="bg-brand-800 text-slate-50">
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="card border-accent-600 bg-accent-500/10 p-4 text-sm font-semibold text-accent-500">
              {error}. Is the backend API running on the configured NEXT_PUBLIC_API_URL?
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card h-72 animate-pulse bg-brand-700" />
              ))}
            </div>
          ) : cars.length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-base font-extrabold text-slate-50">No cars match your filters</p>
              <p className="mt-1 text-sm font-semibold text-slate-400">Try widening your budget or clearing some filters.</p>
              <button onClick={() => handleFiltersChange(EMPTY_FILTERS)} className="btn-primary mt-4">
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {cars.map((car) => (
                  <CarCard key={car._id} car={car} />
                ))}
              </div>

              {pages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-2">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="btn-secondary disabled:opacity-40"
                  >
                    ← Prev
                  </button>
                  <span className="px-3 text-sm font-bold text-slate-50">
                    Page {page} of {pages}
                  </span>
                  <button
                    disabled={page >= pages}
                    onClick={() => setPage((p) => Math.min(pages, p + 1))}
                    className="btn-secondary disabled:opacity-40"
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CarsBrowsePage() {
  return (
    <Suspense fallback={<div className="container-page py-16 text-center text-slate-400">Loading…</div>}>
      <CarsBrowseInner />
    </Suspense>
  );
}
