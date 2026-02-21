import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-6 pt-20">
      <h1 className="text-6xl font-light text-primary mb-4">404</h1>
      <p className="text-lg text-text-secondary mb-8">Page not found</p>
      <Link
        href="/"
        className="inline-flex items-center justify-center px-8 py-3 rounded-full font-medium transition-all duration-300 text-sm tracking-wide bg-accent text-white hover:bg-accent-light hover:shadow-[0_0_20px_rgba(184,134,11,0.4)]"
      >
        Go Home
      </Link>
    </div>
  );
}
