import Link from "next/link";

// ============================================================
// DAVENUE — 404 Not Found Page
// ============================================================

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "var(--bg-primary)" }}
    >
      <div className="text-center max-w-md px-4">
        <div
          className="text-8xl font-outfit font-black mb-4"
          style={{
            background: "linear-gradient(135deg, rgba(30,109,255,0.3), rgba(0,212,255,0.2))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          404
        </div>
        <h1 className="text-2xl font-outfit font-bold text-white mb-3">
          Page Not Found
        </h1>
        <p
          className="text-sm mb-8 leading-relaxed"
          style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}
        >
          The page you&apos;re looking for doesn&apos;t exist or has been
          moved. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="btn-primary" id="not-found-home">
            ← Back to Home
          </Link>
          <Link
            href="/products"
            className="btn-outline"
            id="not-found-products"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
