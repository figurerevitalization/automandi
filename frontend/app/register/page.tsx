"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    role: "buyer",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await register(form);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <h1 className="text-2xl font-black text-slate-50">Create your account</h1>
          <p className="mt-1 text-sm font-semibold text-slate-400">Buy or sell cars in a few clicks.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-400">Full name</label>
              <input required value={form.name} onChange={(e) => update("name", e.target.value)} className="input-field" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-400">Phone</label>
                <input value={form.phone} onChange={(e) => update("phone", e.target.value)} className="input-field" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-slate-400">City</label>
                <input value={form.city} onChange={(e) => update("city", e.target.value)} className="input-field" />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-400">Email</label>
              <input
                type="email"
                required
                suppressHydrationWarning
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-400">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-400">I want to</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "buyer", label: "Buy a car" },
                  { value: "seller", label: "Sell a car" },
                ].map((opt) => (
                  <button
                    type="button"
                    key={opt.value}
                    onClick={() => update("role", opt.value)}
                    className={`rounded-xl border px-3 py-2 text-sm font-bold transition ${
                      form.role === opt.value
                        ? "border-accent-500 bg-accent-500 text-white shadow-sm"
                        : "border-brand-700 bg-brand-800 text-slate-50 hover:border-accent-500 hover:text-accent-500"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-sm font-bold text-accent-500">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm font-semibold text-slate-400">
            Already have an account?{" "}
            <Link href="/login" className="font-extrabold text-accent-500 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
