import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-500 text-white shadow-md">
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <path
            d="M3 13l1.5-5A2 2 0 0 1 6.4 6.5h11.2a2 2 0 0 1 1.9 1.5L21 13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M3 13h18v3.5a1 1 0 0 1-1 1h-1.2a1 1 0 0 1-1-1V16H6.2v.5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V13z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="7" cy="16.5" r="1.4" fill="currentColor" />
          <circle cx="17" cy="16.5" r="1.4" fill="currentColor" />
        </svg>
      </span>
      <span className="text-xl font-black tracking-tight text-slate-50">
        Auto<span className="text-accent-500">Mandi</span>
      </span>
    </Link>
  );
}
