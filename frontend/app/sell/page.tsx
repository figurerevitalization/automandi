"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { api } from "@/lib/api";
import { Car } from "@/lib/types";

const FUEL_TYPES = ["Petrol", "Diesel", "CNG", "Electric", "Hybrid", "LPG"];
const TRANSMISSIONS = ["Manual", "Automatic"];
const BODY_TYPES = ["Hatchback", "Sedan", "SUV", "MUV", "Coupe", "Convertible", "Pickup"];

const initialForm = {
  brand: "",
  model: "",
  variant: "",
  year: new Date().getFullYear() - 1,
  price: "",
  kmDriven: "",
  fuelType: "Petrol",
  transmission: "Manual",
  bodyType: "Hatchback",
  city: "",
  color: "",
  ownerNumber: 1,
  insuranceValid: false,
  description: "",
};

export default function SellPage() {
  const { user, token, loading: authLoading } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState(initialForm);
  const [images, setImages] = useState<File[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<Car | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login?next=/sell");
    }
  }, [authLoading, user, router]);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []).slice(0, 8);
    setImages(files);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => data.append(key, String(value)));
      images.forEach((file) => data.append("images", file));

      const res = await api.post<{ car: Car }>("/cars", data, token);
      setSuccess(res.car);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create listing");
    } finally {
      setSubmitting(false);
    }
  }

  if (authLoading || !user) {
    return <div className="container-page py-16 text-center text-slate-400">Loading…</div>;
  }

  if (success) {
    return (
      <div className="container-page flex min-h-[60vh] items-center justify-center py-12">
        <div className="card max-w-md p-8 text-center">
          <h1 className="text-xl font-bold text-slate-50">Listing published!</h1>
          <p className="mt-2 text-sm text-slate-400">
            Your {success.brand} {success.model} is now live on AutoMandi.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link href={`/cars/${success._id}`} className="btn-primary">
              View Listing
            </Link>
            <Link href="/dashboard" className="btn-secondary">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-black text-slate-50">Sell Your Car</h1>
        <p className="mt-1 text-sm font-semibold text-slate-400">
          Fill in the details below — listings go live instantly.
        </p>

        <form onSubmit={handleSubmit} className="card mt-6 space-y-6 p-6">
          <div>
            <h2 className="text-base font-extrabold text-slate-50">Basic Details</h2>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Brand" required>
                <input required value={form.brand} onChange={(e) => update("brand", e.target.value)} className="input-field" placeholder="e.g. Maruti Suzuki" />
              </Field>
              <Field label="Model" required>
                <input required value={form.model} onChange={(e) => update("model", e.target.value)} className="input-field" placeholder="e.g. Swift" />
              </Field>
              <Field label="Variant">
                <input value={form.variant} onChange={(e) => update("variant", e.target.value)} className="input-field" placeholder="e.g. VXI" />
              </Field>
              <Field label="Year" required>
                <input
                  type="number"
                  required
                  min={1980}
                  max={new Date().getFullYear()}
                  value={form.year}
                  onChange={(e) => update("year", Number(e.target.value))}
                  className="input-field"
                />
              </Field>
            </div>
          </div>

          <div>
            <h2 className="text-base font-extrabold text-slate-50">Pricing & Usage</h2>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Asking Price (₹)" required>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.price}
                  onChange={(e) => update("price", e.target.value)}
                  className="input-field"
                  placeholder="e.g. 650000"
                />
              </Field>
              <Field label="KM Driven" required>
                <input
                  type="number"
                  required
                  min={0}
                  value={form.kmDriven}
                  onChange={(e) => update("kmDriven", e.target.value)}
                  className="input-field"
                  placeholder="e.g. 25000"
                />
              </Field>
              <Field label="Number of Owners">
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={form.ownerNumber}
                  onChange={(e) => update("ownerNumber", Number(e.target.value))}
                  className="input-field"
                />
              </Field>
              <Field label="City" required>
                <input required value={form.city} onChange={(e) => update("city", e.target.value)} className="input-field" placeholder="e.g. Mumbai" />
              </Field>
            </div>
          </div>

          <div>
            <h2 className="text-base font-extrabold text-slate-50">Specifications</h2>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field label="Fuel Type">
                <select value={form.fuelType} onChange={(e) => update("fuelType", e.target.value)} className="input-field font-semibold">
                  {FUEL_TYPES.map((f) => <option key={f} value={f} className="bg-brand-800 text-slate-50">{f}</option>)}
                </select>
              </Field>
              <Field label="Transmission">
                <select value={form.transmission} onChange={(e) => update("transmission", e.target.value)} className="input-field font-semibold">
                  {TRANSMISSIONS.map((t) => <option key={t} value={t} className="bg-brand-800 text-slate-50">{t}</option>)}
                </select>
              </Field>
              <Field label="Body Type">
                <select value={form.bodyType} onChange={(e) => update("bodyType", e.target.value)} className="input-field font-semibold">
                  {BODY_TYPES.map((b) => <option key={b} value={b} className="bg-brand-800 text-slate-50">{b}</option>)}
                </select>
              </Field>
              <Field label="Color">
                <input value={form.color} onChange={(e) => update("color", e.target.value)} className="input-field" placeholder="e.g. White" />
              </Field>
              <Field label="Insurance">
                <label className="flex h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-brand-700 bg-brand-800 px-3.5">
                  <input
                    type="checkbox"
                    checked={form.insuranceValid}
                    onChange={(e) => update("insuranceValid", e.target.checked)}
                    className="h-4 w-4 rounded border-brand-700 bg-brand-800 text-accent-500 accent-accent-500"
                  />
                  <span className="text-sm font-semibold text-slate-50">Valid insurance</span>
                </label>
              </Field>
            </div>
          </div>

          <Field label="Description">
            <textarea
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              rows={4}
              className="input-field resize-none"
              placeholder="Describe the car's condition, service history, and any additional details..."
            />
          </Field>

          <Field label="Photos (up to 8)">
            <input type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={handleImageChange} className="input-field cursor-pointer" />
            {images.length > 0 && (
              <p className="mt-1 text-xs font-semibold text-slate-400">{images.length} photo(s) selected</p>
            )}
          </Field>

          {error && <p className="text-sm font-bold text-accent-500">{error}</p>}

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? "Publishing…" : "Publish Listing"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-bold text-slate-400">
        {label} {required && <span className="text-accent-500">*</span>}
      </span>
      {children}
    </label>
  );
}
