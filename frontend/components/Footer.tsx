import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-700 bg-brand-800">
      <div className="container-page grid grid-cols-2 gap-8 py-12 sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <Logo />
          <p className="mt-3 text-xs font-semibold leading-relaxed text-slate-400">
            AutoMandi is an independent used-car marketplace demo project — a CarDekho-inspired
            build with original branding, made to showcase full-stack product engineering.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-extrabold text-slate-50">Explore</h4>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-slate-400">
            <li><Link href="/cars" className="hover:text-accent-500 transition-colors">Buy Used Cars</Link></li>
            <li><Link href="/sell" className="hover:text-accent-500 transition-colors">Sell Your Car</Link></li>
            <li><Link href="/dashboard" className="hover:text-accent-500 transition-colors">My Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-extrabold text-slate-50">Popular Cities</h4>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-slate-400">
            {["Mumbai", "Delhi", "Bengaluru", "Pune"].map((c) => (
              <li key={c}>
                <Link href={`/cars?city=${encodeURIComponent(c)}`} className="hover:text-accent-500 transition-colors">
                  Used Cars in {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-extrabold text-slate-50">Account</h4>
          <ul className="mt-3 space-y-2 text-xs font-semibold text-slate-400">
            <li><Link href="/login" className="hover:text-accent-500 transition-colors">Login</Link></li>
            <li><Link href="/register" className="hover:text-accent-500 transition-colors">Create Account</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-700 py-5 text-center text-xs font-semibold text-slate-400">
        © {new Date().getFullYear()} AutoMandi. Demo project — not affiliated with any third-party car marketplace.
      </div>
    </footer>
  );
}
