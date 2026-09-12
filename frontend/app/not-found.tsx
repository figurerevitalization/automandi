import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-6xl font-extrabold text-accent-500">404</p>
      <h1 className="mt-3 text-xl font-bold text-slate-50">Page not found</h1>
      <p className="mt-1 text-sm text-slate-400">The car or page you&rsquo;re looking for doesn&rsquo;t exist.</p>
      <Link href="/" className="btn-primary mt-6">
        Back to Home
      </Link>
    </div>
  );
}
