"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import { api } from "@/lib/api";
import { Car } from "@/lib/types";
import { formatPrice, formatKm } from "@/lib/format";
import CarImage from "@/components/CarImage";
import ConfirmDialog from "@/components/ConfirmDialog";

interface Enquiry {
  _id: string;
  message: string;
  phone?: string;
  status: string;
  createdAt: string;
  car: { _id: string; brand: string; model: string; year: number; price: number; images: string[] };
  buyer: { name: string; email: string; phone?: string };
}

export default function DashboardPage() {
  const { user, token, loading: authLoading } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<"listings" | "enquiries">("listings");
  const [cars, setCars] = useState<Car[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login?next=/dashboard");
    }
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!user || !token) return;
    setLoading(true);
    Promise.all([
      api.get<{ cars: Car[] }>("/cars/mine", token),
      api.get<{ enquiries: Enquiry[] }>("/enquiries/received", token),
    ])
      .then(([carsRes, enquiriesRes]) => {
        setCars(carsRes.cars);
        setEnquiries(enquiriesRes.enquiries);
      })
      .finally(() => setLoading(false));
  }, [user, token]);

  async function handleDelete() {
    if (!token || !confirmDeleteId) return;
    const id = confirmDeleteId;
    setDeletingId(id);
    setDeleteError("");
    try {
      await api.del(`/cars/${id}`, token);
      setCars((prev) => prev.filter((c) => c._id !== id));
      setConfirmDeleteId(null);
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : "Failed to delete listing");
    } finally {
      setDeletingId(null);
    }
  }

  if (authLoading || !user) {
    return <div className="container-page py-16 text-center text-slate-400">Loading…</div>;
  }

  return (
    <div className="container-page py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-50">Welcome, {user.name.split(" ")[0]}</h1>
          <p className="mt-1 text-sm font-semibold text-slate-400">Manage your listings and buyer enquiries.</p>
        </div>
        <Link href="/sell" className="btn-primary">
          + Post New Listing
        </Link>
      </div>

      <div className="mt-6 flex gap-2 border-b border-brand-700">
        <button
          onClick={() => setTab("listings")}
          className={`border-b-2 px-4 py-2.5 text-sm font-bold transition ${
            tab === "listings" ? "border-accent-500 text-accent-500" : "border-transparent text-slate-400 hover:text-slate-50"
          }`}
        >
          My Listings ({cars.length})
        </button>
        <button
          onClick={() => setTab("enquiries")}
          className={`border-b-2 px-4 py-2.5 text-sm font-bold transition ${
            tab === "enquiries" ? "border-accent-500 text-accent-500" : "border-transparent text-slate-400 hover:text-slate-50"
          }`}
        >
          Enquiries Received ({enquiries.length})
        </button>
      </div>

      {deleteError && (
        <div className="card mt-6 border-accent-600 bg-accent-500/10 p-3 text-sm font-bold text-accent-500">{deleteError}</div>
      )}

      <div className="mt-6">
        {loading ? (
          <div className="card h-40 animate-pulse bg-brand-700" />
        ) : tab === "listings" ? (
          cars.length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-sm font-bold text-slate-50">You haven&rsquo;t posted any cars yet</p>
              <Link href="/sell" className="btn-primary mt-4 inline-flex">
                Post your first listing
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cars.map((car) => (
                <div key={car._id} className="card flex items-center gap-4 p-4">
                  <div className="h-16 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-brand-700">
                    <CarImage images={car.images} label={`${car.brand} ${car.model}`} compact />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link href={`/cars/${car._id}`} className="truncate text-base font-extrabold text-slate-50 hover:text-accent-500 transition-colors">
                      {car.brand} {car.model} {car.variant}
                    </Link>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">
                      {formatPrice(car.price)} · {formatKm(car.kmDriven)} · {car.year}
                    </p>
                  </div>
                  <span
                    className={`hidden rounded-full px-3 py-1 text-xs font-extrabold sm:inline-block ${
                      car.status === "active"
                        ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-500"
                        : car.status === "sold"
                        ? "border border-brand-700 bg-brand-700 text-slate-400"
                        : "border border-amber-500/30 bg-amber-500/10 text-amber-500"
                    }`}
                  >
                    {car.status}
                  </span>
                  <button
                    onClick={() => setConfirmDeleteId(car._id)}
                    disabled={deletingId === car._id}
                    className="btn-secondary shrink-0 !text-accent-500 hover:!bg-accent-500/10"
                  >
                    {deletingId === car._id ? "Deleting…" : "Delete"}
                  </button>
                </div>
              ))}
            </div>
          )
        ) : enquiries.length === 0 ? (
          <div className="card p-10 text-center">
            <p className="text-sm font-bold text-slate-50">No enquiries yet</p>
            <p className="mt-1 text-sm font-semibold text-slate-400">Buyers who message you about your listings will appear here.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {enquiries.map((enquiry) => (
              <div key={enquiry._id} className="card p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/cars/${enquiry.car._id}`}
                      className="font-extrabold text-slate-50 hover:text-accent-500 transition-colors"
                    >
                      {enquiry.car.brand} {enquiry.car.model} ({enquiry.car.year})
                    </Link>
                    <p className="mt-1 text-sm font-medium text-slate-200">{enquiry.message}</p>
                  </div>
                  <span className="rounded-full border border-accent-500/30 bg-accent-500/10 px-3 py-1 text-xs font-bold text-accent-500">
                    {enquiry.status}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-brand-700 pt-3 text-xs font-semibold text-slate-400">
                  <span>From: <strong className="text-slate-50">{enquiry.buyer.name}</strong></span>
                  <span>{enquiry.buyer.email}</span>
                  {enquiry.phone && <span>Phone: <strong className="text-slate-50">{enquiry.phone}</strong></span>}
                  <span>{new Date(enquiry.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={confirmDeleteId !== null}
        title="Delete this listing?"
        message="This cannot be undone. The listing will be removed immediately."
        confirmLabel="Delete"
        loading={deletingId !== null}
        onConfirm={handleDelete}
        onCancel={() => setConfirmDeleteId(null)}
      />
    </div>
  );
}
