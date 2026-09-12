"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "./AuthProvider";
import { api } from "@/lib/api";

export default function EnquiryForm({ carId, sellerName }: { carId: string; sellerName: string }) {
  const { user, token } = useAuth();
  const [message, setMessage] = useState(
    `Hi, I'm interested in this car. Is it still available?`
  );
  const [phone, setPhone] = useState(user?.phone || "");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  if (!user) {
    return (
      <div className="card p-5 text-center">
        <p className="text-sm font-semibold text-slate-200">
          Login to contact <span className="font-extrabold text-slate-50">{sellerName}</span> about this car.
        </p>
        <Link href="/login" className="btn-primary mt-4 w-full">
          Login to Enquire
        </Link>
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      await api.post("/enquiries", { carId, message, phone }, token);
      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Failed to send enquiry");
    }
  }

  if (status === "sent") {
    return (
      <div className="card p-5 text-center">
        <p className="text-base font-extrabold text-accent-500">✓ Enquiry sent!</p>
        <p className="mt-1 text-sm font-semibold text-slate-400">{sellerName} will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-3.5 p-5">
      <h3 className="text-base font-extrabold text-slate-50">Contact Seller</h3>
      <div>
        <label className="mb-1 block text-xs font-bold text-slate-400">Your phone</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="input-field"
          placeholder="10-digit mobile number"
        />
      </div>
      <div>
        <label className="mb-1 block text-xs font-bold text-slate-400">Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="input-field resize-none"
          required
        />
      </div>
      {error && <p className="text-xs font-semibold text-accent-500">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-primary w-full">
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
