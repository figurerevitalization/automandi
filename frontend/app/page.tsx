import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import CarCard from "@/components/CarCard";
import Hero3DModel from "@/components/Hero3DModel";
import LampDecor from "@/components/LampDecor";
import { api } from "@/lib/api";
import { Car, CarListResponse } from "@/lib/types";

const POPULAR_BRANDS = [
  "Maruti Suzuki",
  "Hyundai",
  "Tata",
  "Honda",
  "Mahindra",
  "Kia",
  "Toyota",
  "Volkswagen",
];

const POPULAR_CITIES = ["Mumbai", "Delhi", "Bengaluru", "Pune", "Chennai", "Hyderabad"];

const STEPS = [
  {
    title: "Search & Compare",
    desc: "Filter thousands of verified used cars by budget, brand, fuel type and city.",
  },
  {
    title: "Inspect & Connect",
    desc: "View detailed specs, photos and seller info, then send an enquiry directly.",
  },
  {
    title: "Close the Deal",
    desc: "Negotiate with the seller and finalize paperwork with confidence.",
  },
];

async function getFeaturedCars(): Promise<Car[]> {
  try {
    const data = await api.get<CarListResponse>("/cars?limit=8&sort=newest");
    return data.cars;
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featuredCars = await getFeaturedCars();

  return (
    <div>
      <LampDecor />

      <section className="container-page pt-8">
        <div className="rounded-[2rem] border border-brand-700 bg-gradient-to-br from-brand-800 via-brand-800 to-brand-700/50 px-6 py-14 shadow-card sm:px-12 sm:py-16">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_600px]">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-accent-500/30 bg-accent-500/10 px-3.5 py-1.5 text-xs font-bold text-accent-500">
                ★ India&rsquo;s trusted marketplace for used cars
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight text-slate-50 sm:text-5xl">
                Find your perfect <span className="text-accent-500">second-hand car</span> in minutes
              </h1>
              <p className="mt-4 max-w-xl text-base font-medium text-slate-300">
                Browse thousands of verified listings, compare prices, and connect directly with
                sellers — no middlemen, no hidden fees.
              </p>

              <div className="mt-8 max-w-2xl">
                <SearchBar />
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {POPULAR_BRANDS.map((brand) => (
                  <Link
                    key={brand}
                    href={`/cars?brand=${encodeURIComponent(brand)}`}
                    className="rounded-full border border-brand-700 bg-brand-700/80 px-3.5 py-1.5 text-xs font-semibold text-slate-50 transition hover:border-accent-500 hover:bg-accent-500 hover:text-white"
                  >
                    {brand}
                  </Link>
                ))}
              </div>
            </div>

            <div className="hidden lg:block">
              <Hero3DModel />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="card grid grid-cols-2 divide-x divide-y divide-brand-700 sm:grid-cols-4 sm:divide-y-0">
          {[
            { label: "Active Listings", value: "10,000+" },
            { label: "Cities Covered", value: "50+" },
            { label: "Verified Sellers", value: "3,200+" },
            { label: "Happy Buyers", value: "25,000+" },
          ].map((stat) => (
            <div key={stat.label} className="p-6 text-center">
              <p className="text-2xl font-black text-accent-500">{stat.value}</p>
              <p className="mt-1 text-xs font-semibold text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {featuredCars.length > 0 && (
        <section className="container-page py-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-50">Featured Listings</h2>
              <p className="mt-1 text-sm font-medium text-slate-400">Hand-picked, freshly listed cars near you</p>
            </div>
            <Link href="/cars" className="hidden text-sm font-bold text-accent-500 hover:underline sm:block">
              View all cars →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>

          <div className="mt-6 text-center sm:hidden">
            <Link href="/cars" className="btn-secondary">
              View all cars →
            </Link>
          </div>
        </section>
      )}

      <section className="container-page py-10">
        <h2 className="text-2xl font-bold text-slate-50">How AutoMandi works</h2>
        <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent-500/10 border border-accent-500/30 text-base font-black text-accent-500">
                {i + 1}
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-50">{step.title}</h3>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-400">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-10">
        <h2 className="text-2xl font-bold text-slate-50">Used Cars by City</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {POPULAR_CITIES.map((city) => (
            <Link
              key={city}
              href={`/cars?city=${encodeURIComponent(city)}`}
              className="rounded-full border border-brand-700 bg-brand-800 px-5 py-2.5 text-sm font-semibold text-slate-50 transition hover:border-accent-500 hover:text-accent-500 hover:shadow-sm"
            >
              {city}
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page py-12">
        <div className="card flex flex-col items-center justify-between gap-6 bg-gradient-to-r from-accent-600 to-accent-500 p-8 text-white shadow-xl sm:flex-row">
          <div>
            <h3 className="text-2xl font-black text-white">Have a car to sell?</h3>
            <p className="mt-1 text-sm font-medium text-red-100">
              List your car for free and reach thousands of verified buyers today.
            </p>
          </div>
          <Link
            href="/sell"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-accent-600 shadow-md transition hover:bg-slate-100 active:scale-95"
          >
            Sell Your Car →
          </Link>
        </div>
      </section>
    </div>
  );
}
