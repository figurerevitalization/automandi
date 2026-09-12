import { notFound } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/api";
import { Car } from "@/lib/types";
import { formatPrice, formatKm } from "@/lib/format";
import CarGallery from "@/components/CarGallery";
import EnquiryForm from "@/components/EnquiryForm";

async function getCar(id: string): Promise<Car | null> {
  try {
    const data = await api.get<{ car: Car }>(`/cars/${id}`);
    return data.car;
  } catch {
    return null;
  }
}

const SPECS = (car: Car) => [
  { label: "Brand", value: car.brand },
  { label: "Model", value: car.model },
  { label: "Variant", value: car.variant || "—" },
  { label: "Year", value: car.year },
  { label: "Registration Year", value: car.registrationYear || car.year },
  { label: "KM Driven", value: formatKm(car.kmDriven) },
  { label: "Fuel Type", value: car.fuelType },
  { label: "Transmission", value: car.transmission },
  { label: "Body Type", value: car.bodyType },
  { label: "Owners", value: car.ownerNumber },
  { label: "Color", value: car.color || "—" },
  { label: "Insurance", value: car.insuranceValid ? "Valid" : "Expired / Not available" },
];

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = await getCar(id);
  if (!car) notFound();

  const seller = typeof car.seller === "object" ? car.seller : null;

  return (
    <div className="container-page py-8">
      <nav className="mb-4 text-sm font-medium text-slate-400">
        <Link href="/cars" className="hover:text-accent-500 font-semibold transition-colors">Used Cars</Link>
        <span className="mx-1.5">/</span>
        <span className="font-bold text-slate-50">{car.brand} {car.model}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <CarGallery images={car.images} label={`${car.brand} ${car.model}`} />

          <div className="mt-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="text-3xl font-black text-slate-50">
                  {car.brand} {car.model} {car.variant}
                </h1>
                <p className="mt-1 text-sm font-semibold text-slate-400">
                  {car.year} · {formatKm(car.kmDriven)} · {car.city}
                </p>
              </div>
              <p className="text-3xl font-black text-accent-500">{formatPrice(car.price)}</p>
            </div>

            {car.description && (
              <p className="mt-4 text-sm font-medium leading-relaxed text-slate-200">{car.description}</p>
            )}
          </div>

          <div className="mt-8">
            <h2 className="text-xl font-extrabold text-slate-50">Specifications</h2>
            <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 rounded-xl2 border border-brand-700 bg-brand-800 p-5 shadow-card sm:grid-cols-2">
              {SPECS(car).map((spec) => (
                <div key={spec.label} className="flex items-center justify-between border-b border-brand-700 py-2.5 text-sm">
                  <span className="font-semibold text-slate-400">{spec.label}</span>
                  <span className="font-extrabold text-slate-50">{spec.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          {seller && (
            <div className="card p-5">
              <h3 className="text-sm font-extrabold text-slate-50">Seller Information</h3>
              <p className="mt-2 text-base font-bold text-slate-50">{seller.name}</p>
              {seller.city && <p className="text-xs font-semibold text-slate-400">{seller.city}</p>}
              <p className="mt-3 text-xs font-medium text-slate-400">{car.views} people viewed this listing</p>
            </div>
          )}

          <EnquiryForm carId={car._id} sellerName={seller?.name || "the seller"} />
        </aside>
      </div>
    </div>
  );
}
