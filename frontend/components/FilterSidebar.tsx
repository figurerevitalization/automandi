"use client";

const FUEL_TYPES = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid", "LPG"];
const TRANSMISSIONS = ["Manual", "Automatic"];
const BODY_TYPES = ["Hatchback", "Sedan", "SUV", "MUV", "Coupe", "Convertible", "Pickup"];
const PRICE_MAX = 5000000;

export interface Filters {
  brand: string[];
  city: string[];
  fuelType: string[];
  transmission: string[];
  bodyType: string[];
  minPrice: number;
  maxPrice: number;
}

export const EMPTY_FILTERS: Filters = {
  brand: [],
  city: [],
  fuelType: [],
  transmission: [],
  bodyType: [],
  minPrice: 0,
  maxPrice: PRICE_MAX,
};

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function CheckboxGroup({
  title,
  options,
  selected,
  onChange,
}: {
  title: string;
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div className="border-b border-brand-700 py-4">
      <h4 className="text-sm font-extrabold text-slate-50">{title}</h4>
      <div className="mt-3 flex max-h-40 flex-col gap-2 overflow-y-auto pr-1">
        {options.map((opt) => (
          <label key={opt} className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-slate-200 transition hover:text-slate-50">
            <input
              type="checkbox"
              checked={selected.includes(opt)}
              onChange={() => onChange(toggleValue(selected, opt))}
              className="h-4 w-4 rounded border-brand-700 bg-brand-800 text-accent-500 focus:ring-accent-500 accent-accent-500"
            />
            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function FilterSidebar({
  filters,
  onChange,
  brands,
  cities,
}: {
  filters: Filters;
  onChange: (next: Filters) => void;
  brands: string[];
  cities: string[];
}) {
  const activeCount =
    filters.brand.length +
    filters.city.length +
    filters.fuelType.length +
    filters.transmission.length +
    filters.bodyType.length +
    (filters.minPrice > 0 ? 1 : 0) +
    (filters.maxPrice < PRICE_MAX ? 1 : 0);

  return (
    <aside className="card h-fit p-5">
      <div className="flex items-center justify-between border-b border-brand-700 pb-3">
        <h3 className="text-base font-extrabold text-slate-50">Filters</h3>
        {activeCount > 0 && (
          <button
            onClick={() => onChange(EMPTY_FILTERS)}
            className="text-xs font-bold text-accent-500 hover:underline"
          >
            Clear all ({activeCount})
          </button>
        )}
      </div>

      <div className="border-b border-brand-700 py-4">
        <h4 className="text-sm font-extrabold text-slate-50">Budget</h4>
        <div className="mt-2 flex items-center justify-between text-xs font-bold text-slate-50">
          <span>₹{(filters.minPrice / 100000).toFixed(1)}L</span>
          <span>—</span>
          <span>₹{(filters.maxPrice / 100000).toFixed(1)}L</span>
        </div>
        <input
          type="range"
          min={0}
          max={PRICE_MAX}
          step={50000}
          value={filters.maxPrice}
          onChange={(e) => onChange({ ...filters, maxPrice: Number(e.target.value) })}
          className="mt-3 w-full accent-accent-500 cursor-pointer"
        />
      </div>

      <CheckboxGroup
        title="Brand"
        options={brands}
        selected={filters.brand}
        onChange={(next) => onChange({ ...filters, brand: next })}
      />
      <CheckboxGroup
        title="City"
        options={cities}
        selected={filters.city}
        onChange={(next) => onChange({ ...filters, city: next })}
      />
      <CheckboxGroup
        title="Fuel Type"
        options={FUEL_TYPES}
        selected={filters.fuelType}
        onChange={(next) => onChange({ ...filters, fuelType: next })}
      />
      <CheckboxGroup
        title="Transmission"
        options={TRANSMISSIONS}
        selected={filters.transmission}
        onChange={(next) => onChange({ ...filters, transmission: next })}
      />
      <CheckboxGroup
        title="Body Type"
        options={BODY_TYPES}
        selected={filters.bodyType}
        onChange={(next) => onChange({ ...filters, bodyType: next })}
      />
    </aside>
  );
}
