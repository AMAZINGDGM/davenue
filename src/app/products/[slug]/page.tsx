import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";
import { formatPrice, getDiscountPercent } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import ProductDetailImage from "@/components/ProductDetailImage";

// ============================================================
// DAVENUE — Product Detail Page
// Shows full product info, gallery, defects, specs, and CTAs
// ============================================================

// Generate static params for all product slugs
export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

// Dynamic metadata per product
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const related = getRelatedProducts(product, 3);
  const discount = product.originalPrice
    ? getDiscountPercent(product.price, product.originalPrice)
    : null;

  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh" }}>
      {/* ── Breadcrumb ── */}
      <div
        className="border-b"
        style={{ borderColor: "rgba(30,109,255,0.08)", background: "var(--bg-secondary)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-xs" aria-label="Breadcrumb">
            <Link
              href="/"
              className="transition-colors"
              style={{ color: "var(--text-dim)" }}
            >
              Home
            </Link>
            <span style={{ color: "var(--text-dim)" }}>/</span>
            <Link
              href="/products"
              className="transition-colors"
              style={{ color: "var(--text-dim)" }}
            >
              Products
            </Link>
            <span style={{ color: "var(--text-dim)" }}>/</span>
            <span style={{ color: "var(--text-muted)" }} className="font-medium truncate max-w-xs">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left: Image */}
          <div className="space-y-4">
            {/* Main image */}
            <div
              className="w-full aspect-square rounded-2xl overflow-hidden relative"
              style={{
                background: "#08111f",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/*
                EDIT: Product photo loads from product.image path in products.ts.
                Missing images show a clean placeholder automatically.
              */}
              <ProductDetailImage src={product.image} alt={product.name} />
            </div>

            {/* Gallery thumbnails */}
            {product.gallery.length > 1 && (
              <div className="flex gap-3">
                {product.gallery.slice(0, 4).map((_, i) => (
                  <div
                    key={i}
                    className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 relative"
                    style={{
                      background: "#08111f",
                      border:
                        i === 0
                          ? "2px solid rgba(255,255,255,0.2)"
                          : "1px solid rgba(255,255,255,0.07)",
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right: Product Info */}
          <div className="space-y-6">
            {/* Category + Condition */}
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-[10px] font-outfit font-semibold tracking-[0.2em] uppercase"
                style={{ color: "var(--accent-cyan-dim)" }}
              >
                {product.category}
              </span>
              <span style={{ color: "var(--text-dim)" }}>·</span>
              <ConditionBadge condition={product.condition} />
              {product.isFeatured && (
                <>
                  <span style={{ color: "var(--text-dim)" }}>·</span>
                  <span
                    className="text-[10px] font-outfit font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: "rgba(0,212,255,0.1)",
                      border: "1px solid rgba(0,212,255,0.2)",
                      color: "#00d4ff",
                    }}
                  >
                    ★ Featured
                  </span>
                </>
              )}
            </div>

            {/* Product Name */}
            <h1
              className="font-outfit font-bold text-3xl sm:text-4xl text-white"
              style={{ letterSpacing: "-0.01em", lineHeight: 1.2 }}
            >
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-end gap-3">
              <span
                className="text-3xl font-outfit font-black text-white"
              >
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span
                    className="text-lg line-through mb-0.5"
                    style={{ color: "var(--text-dim)" }}
                  >
                    {formatPrice(product.originalPrice)}
                  </span>
                  {discount && (
                    <span className="text-sm font-outfit font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-400 mb-0.5">
                      -{discount}%
                    </span>
                  )}
                </>
              )}
            </div>

            {/* Stock Status */}
            <StockDisplay status={product.stockStatus} />

            {/* Condition Description */}
            {product.isPreloved && (
              <div
                className="p-4 rounded-xl"
                style={{
                  background: "rgba(255,152,0,0.06)",
                  border: "1px solid rgba(255,152,0,0.2)",
                }}
              >
                <p
                  className="text-xs font-outfit font-semibold tracking-[0.15em] uppercase mb-2"
                  style={{ color: "#ffb74d" }}
                >
                  Condition Notes
                </p>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: "var(--text-secondary)",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {product.conditionDescription}
                </p>
              </div>
            )}

            {/* Short Description */}
            <p
              className="text-base leading-relaxed"
              style={{
                color: "var(--text-muted)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              {product.shortDescription}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={product.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 flex items-center justify-center gap-2 font-inter font-semibold text-sm py-3.5 px-6 rounded-xl transition-all duration-200 hover:opacity-90 ${
                  product.stockStatus === "Sold Out"
                    ? "opacity-40 cursor-not-allowed"
                    : ""
                }`}
                style={{ background: "#EE4D2D", color: "white" }}
                id={`product-detail-buy-${product.id}`}
                aria-label={`Buy ${product.name} on Shopee Indonesia`}
                aria-disabled={product.stockStatus === "Sold Out"}
              >
                <CartIconSm />
                {product.stockStatus === "Sold Out" ? "Sold Out" : "Buy on Shopee"}
              </a>
              <Link
                href="/products"
                className="flex-1 flex items-center justify-center font-inter font-medium text-sm py-3.5 px-6 rounded-xl transition-all duration-200"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#7a8a9e",
                }}
                id="product-detail-back-to-products"
              >
                ← Back to Products
              </Link>
            </div>

            {/* Shopee disclaimer */}
            <p
              className="text-xs flex items-center gap-1.5"
              style={{ color: "#3d4e60", fontFamily: "Inter, sans-serif" }}
            >
              <CheckIcon />
              Purchased through Shopee Indonesia. Buyer protection applies.
            </p>
          </div>
        </div>

        {/* ── Full Details Section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {/* Full Description */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div
              className="p-6 rounded-2xl"
              style={{
                background: "#060d1c",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <h2
                className="font-outfit font-bold text-lg text-white mb-4"
                style={{ letterSpacing: "-0.01em" }}
              >
                Full Description
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {product.fullDescription}
              </p>
            </div>

            {/* Product Highlights */}
            {product.productHighlights.length > 0 && (
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: "rgba(6,18,40,0.6)",
                  border: "1px solid rgba(30,109,255,0.1)",
                }}
              >
                <h2 className="font-outfit font-bold text-lg text-white mb-4">
                  Product Highlights
                </h2>
                <ul className="space-y-3">
                  {product.productHighlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs"
                        style={{
                          background: "rgba(30,109,255,0.2)",
                          border: "1px solid rgba(30,109,255,0.3)",
                          color: "#4d8fff",
                        }}
                      >
                        ✓
                      </span>
                      <span
                        className="text-sm"
                        style={{
                          color: "var(--text-secondary)",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {hl}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Defects/Notes — shown only for preloved */}
            {product.defectsOrNotes && product.defectsOrNotes.length > 0 && (
              <div
                className="p-6 rounded-2xl"
                style={{
                  background: "rgba(255,152,0,0.04)",
                  border: "1px solid rgba(255,152,0,0.2)",
                }}
              >
                <h2
                  className="font-outfit font-bold text-lg mb-4"
                  style={{ color: "#ffb74d" }}
                >
                  ⚠️ Defects & Honest Notes
                </h2>
                <p
                  className="text-xs mb-4"
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  We believe in full transparency. Please read these notes
                  carefully before purchasing.
                </p>
                <ul className="space-y-2">
                  {product.defectsOrNotes.map((note, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="flex-shrink-0 text-sm" style={{ color: "#ffb74d" }}>
                        —
                      </span>
                      <span
                        className="text-sm"
                        style={{
                          color: "var(--text-secondary)",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Specs */}
          {product.sizeOrSpec && (
            <div>
              <div
                className="p-6 rounded-2xl sticky top-24"
                style={{
                  background: "rgba(6,18,40,0.7)",
                  border: "1px solid rgba(30,109,255,0.1)",
                }}
              >
                <h2 className="font-outfit font-bold text-lg text-white mb-5">
                  Specifications
                </h2>
                <dl className="space-y-4">
                  {Object.entries(product.sizeOrSpec).map(([key, value]) => (
                    <div key={key} style={{ borderBottom: "1px solid rgba(30,109,255,0.07)" }} className="pb-3 last:border-0 last:pb-0">
                      <dt
                        className="text-[10px] font-outfit font-semibold tracking-[0.15em] uppercase mb-1"
                        style={{ color: "var(--text-dim)" }}
                      >
                        {key}
                      </dt>
                      <dd
                        className="text-sm font-medium text-white"
                        style={{ fontFamily: "Inter, sans-serif" }}
                      >
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
        </div>

        {/* ── Related Products ── */}
        {related.length > 0 && (
          <div>
            <div
              className="w-full h-px mb-12"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(30,109,255,0.2), transparent)",
              }}
            />
            <h2
              className="font-outfit font-bold text-2xl text-white mb-8"
              style={{ letterSpacing: "-0.01em" }}
            >
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// (Image helpers are handled inline above)

function ConditionBadge({ condition }: { condition: string }) {
  if (condition === "New") {
    return <span className="badge-new text-[10px]">New</span>;
  }
  const label = condition.replace("Preloved — ", "");
  return (
    <span className="badge-preloved text-[10px]">
      Preloved · {label}
    </span>
  );
}

function StockDisplay({ status }: { status: string }) {
  if (status === "In Stock") {
    return (
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-sm font-outfit font-semibold text-green-400">
          In Stock — Ready to Ship
        </span>
      </div>
    );
  }
  if (status === "Low Stock") {
    return (
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-yellow-400" />
        <span
          className="text-sm font-outfit font-semibold"
          style={{ color: "#ffd54f" }}
        >
          Low Stock — Order Soon
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <span className="w-2 h-2 rounded-full bg-gray-600" />
      <span
        className="text-sm font-outfit font-semibold"
        style={{ color: "var(--text-dim)" }}
      >
        Sold Out
      </span>
    </div>
  );
}


function CartIconSm() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#3d4e60" }} aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
