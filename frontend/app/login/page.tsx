"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container-page flex min-h-[70vh] items-center justify-center py-12">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <h1 className="text-2xl font-black text-slate-50">Welcome back</h1>
          <p className="mt-1 text-sm font-semibold text-slate-400">Login to manage your listings and enquiries.</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-400">Email</label>
              <input
                type="email"
                required
                suppressHydrationWarning
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-400">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm font-bold text-accent-500">{error}</p>}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "Logging in…" : "Login"}
            </button>
          </form>

          <p className="mt-5 text-center text-sm font-semibold text-slate-400">
            Don&rsquo;t have an account?{" "}
            <Link href="/register" className="font-extrabold text-accent-500 hover:underline">
              Sign up
            </Link>
          </p>

          <div className="mt-5 rounded-xl border border-brand-700 bg-brand-700/50 p-3.5 text-xs font-medium text-slate-400">
            Demo login: <span className="font-mono font-bold text-slate-50">seller@automandi.demo</span> /{" "}
            <span className="font-mono font-bold text-slate-50">password123</span>
          </div>
        </div>
      </div>
    </div>
  );
}
