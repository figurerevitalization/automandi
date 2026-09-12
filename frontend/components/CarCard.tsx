import Link from "next/link";
import { Car } from "@/lib/types";
import { formatPrice, formatKm } from "@/lib/format";
import CarImage from "./CarImage";

export default function CarCard({ car }: { car: Car }) {
  return (
    <Link href={`/cars/${car._id}`} className="card group block overflow-hidden hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-700">
        <CarImage
          images={car.images}
          label={`${car.brand} ${car.model}`}
          className="transition duration-300 group-hover:scale-105"
        />
        {car.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-bold text-white shadow-md">
            ★ Featured
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full border border-brand-700 bg-brand-800/90 backdrop-blur-sm px-2.5 py-1 text-xs font-bold text-slate-50 shadow-sm">
          {car.ownerNumber === 1 ? "1st Owner" : `${car.ownerNumber} Owners`}
        </span>
      </div>

      <div className="p-4">
        <h3 className="truncate text-base font-extrabold text-slate-50 group-hover:text-accent-500 transition-colors">
          {car.brand} {car.model}
        </h3>
        <p className="truncate text-xs font-semibold text-slate-400">{car.variant || car.bodyType}</p>

        <p className="mt-2 text-xl font-black text-accent-500">{formatPrice(car.price)}</p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
          <span>{car.year}</span>
          <span className="h-1 w-1 rounded-full bg-slate-400/60" />
          <span>{formatKm(car.kmDriven)}</span>
          <span className="h-1 w-1 rounded-full bg-slate-400/60" />
          <span>{car.fuelType}</span>
          <span className="h-1 w-1 rounded-full bg-slate-400/60" />
          <span>{car.transmission}</span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-brand-700 pt-3">
          <span className="flex items-center gap-1 text-xs font-semibold text-slate-400">
            <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-current text-slate-400">
              <path d="M10 2a6 6 0 0 0-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 0 0-6-6zm0 8.2a2.2 2.2 0 1 1 0-4.4 2.2 2.2 0 0 1 0 4.4z" />
            </svg>
            {car.city}
          </span>
          <span className="text-xs font-bold text-accent-500 group-hover:underline">
            View details →
          </span>
        </div>
      </div>
    </Link>
  );
}
