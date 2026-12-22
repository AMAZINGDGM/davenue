import type { Metadata } from "next";
import ProductGrid from "@/components/ProductGrid";

// ============================================================
// DAVENUE — Products Page
// Full catalog with search and filters
// ============================================================

export const metadata: Metadata = {
  title: "Products",
  description:
    "Jelajahi koleksi lengkap Davenue — parfum, preloved, aksesoris tech, dan style essentials. Filter by kategori, kondisi, dan harga.",
};

export default function ProductsPage() {
  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh" }}>
      {/* Page Header */}
      <div
        className="relative overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% -20%, rgba(30,109,255,0.15) 0%, transparent 70%)",
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(30,109,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(30,109,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-xl">
            <span
              className="text-xs font-outfit font-semibold tracking-[0.3em] uppercase mb-4 block"
              style={{ color: "var(--accent-cyan)" }}
            >
              The Collection
            </span>
            <h1
              className="font-outfit font-bold text-4xl sm:text-5xl text-white mb-4"
              style={{ letterSpacing: "-0.01em" }}
            >
              All Products
            </h1>
            <div className="w-16 h-[2px] rounded-full mb-5" style={{ background: "linear-gradient(90deg, #1e6dff, #00d4ff)" }} />
            <p
              className="text-base"
              style={{
                color: "var(--text-muted)",
                fontFamily: "Inter, sans-serif",
                lineHeight: 1.7,
              }}
            >
              Browse our full curated catalog — from signature fragrances to
              honest preloved finds, tech accessories, and style essentials.
              Every item, every price, every condition listed clearly.
            </p>
          </div>
        </div>
      </div>

      {/* Product Grid Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ProductGrid showFilters={true} />
      </div>
    </div>
  );
}
