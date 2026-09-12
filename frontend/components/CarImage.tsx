import { apiOrigin } from "@/lib/api";

export default function CarImage({
  images,
  label,
  className = "",
  compact = false,
}: {
  images: string[];
  label: string;
  className?: string;
  compact?: boolean;
}) {
  if (images && images.length > 0) {
    const src = images[0].startsWith("http") ? images[0] : `${apiOrigin()}${images[0]}`;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={src} alt={label} className={`h-full w-full object-cover ${className}`} />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-brand-600 ${className}`}
    >
      <svg
        viewBox="0 0 64 40"
        className={compact ? "h-1/3 w-1/3 text-slate-200" : "h-2/5 w-2/5 text-slate-200"}
        fill="none"
      >
        <path
          d="M4 26l4-13a5 5 0 0 1 4.7-3.3h30.6A5 5 0 0 1 48 13l4 13"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M2 26h60v7a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-1H9v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="33" r="2.6" fill="currentColor" />
        <circle cx="50" cy="33" r="2.6" fill="currentColor" />
      </svg>
      {!compact && (
        <span className="max-w-[85%] truncate text-center text-xs font-medium text-slate-300">
          {label}
        </span>
      )}
    </div>
  );
}
