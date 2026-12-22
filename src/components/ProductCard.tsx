"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { type Product } from "@/data/products";
import { formatPrice, getDiscountPercent, truncate } from "@/lib/utils";

// ============================================================
// DAVENUE — ProductCard
// Supports real product photos with automatic fallback.
//
// HOW TO ADD PRODUCT PHOTOS:
// 1. Place your photo at: public/products/product-1.png
// 2. Update "image" in src/data/products.ts to: "/products/product-1.png"
// 3. The photo loads automatically — no code change needed
// 4. If image fails to load, a clean placeholder shows instead
// ============================================================

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const discount =
    product.originalPrice
      ? getDiscountPercent(product.price, product.originalPrice)
      : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: "easeOut" }}
      className="group relative flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: "#060d1c",
        border: "1px solid rgba(255,255,255,0.07)",
        transition: "border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.14)";
        el.style.transform = "translateY(-4px)";
        el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.55)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.07)";
        el.style.transform = "translateY(0)";
        el.style.boxShadow = "none";
      }}
    >
      {/* ── Product Image ── */}
      <div className="relative w-full aspect-[4/3] overflow-hidden" style={{ background: "#060d1c" }}>
        <ProductImage product={product} />

        {/* Badges — top left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          <ConditionBadge condition={product.condition} />
          {discount && discount >= 10 && (
            <span
              className="text-[10px] font-outfit font-bold px-2 py-0.5 rounded-full"
              style={{ background: "rgba(239,68,68,0.85)", color: "white" }}
            >
              -{discount}%
            </span>
          )}
        </div>

        {/* Sold out overlay */}
        {product.stockStatus === "Sold Out" && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-10">
            <span
              className="text-[10px] font-outfit font-semibold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full"
              style={{
                background: "rgba(0,0,0,0.5)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "rgba(255,255,255,0.4)",
              }}
            >
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* ── Product Info ── */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Category */}
        <span
          className="text-[10px] font-outfit font-medium tracking-[0.18em] uppercase"
          style={{ color: "#5e7a94" }}
        >
          {product.category}
        </span>

        {/* Name */}
        <h3
          className="text-sm font-outfit font-semibold text-white leading-snug"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          {product.name}
        </h3>

        {/* Short description */}
        <p
          className="text-xs leading-relaxed flex-1"
          style={{ color: "#6a8098", fontFamily: "Inter, sans-serif", lineHeight: 1.65 }}
        >
          {truncate(product.shortDescription, 85)}
        </p>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-1">
          <span className="text-base font-outfit font-bold text-white">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span
              className="text-xs line-through"
              style={{ color: "#506070", fontFamily: "Inter, sans-serif" }}
            >
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Stock */}
        <StockBadge status={product.stockStatus} />

        {/* CTAs */}
        <div className="flex gap-2 pt-1">
          <Link
            href={`/products/${product.slug}`}
            className="flex-1 text-center text-xs font-inter font-medium py-2 px-3 rounded-lg transition-all duration-200"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "#6a7a8e",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.color = "white";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.15)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.color = "#6a7a8e";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
            }}
            aria-label={`View ${product.name} details`}
          >
            Details
          </Link>
          <a
            href={product.shopeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex-1 text-center text-xs font-inter font-semibold py-2 px-3 rounded-lg transition-opacity duration-200 hover:opacity-85 ${
              product.stockStatus === "Sold Out" ? "opacity-40 cursor-not-allowed pointer-events-none" : ""
            }`}
            style={{ background: "#EE4D2D", color: "white" }}
            aria-label={`Buy ${product.name} on Shopee Indonesia`}
            aria-disabled={product.stockStatus === "Sold Out"}
          >
            Buy on Shopee
          </a>
        </div>
      </div>
    </motion.article>
  );
}

// ── Product Image with graceful error fallback ──
// Uses a regular <img> tag so onError works reliably.
// If image file doesn't exist → shows clean "coming soon" placeholder.

function ProductImage({ product }: { product: Product }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError && product.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={product.image}
        alt={product.name}
        className="absolute inset-0 w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.04]"
        onError={() => setImgError(true)}
        loading="lazy"
      />
    );
  }

  // Clean placeholder — shown until real product photo is added
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2" style={{ background: "#060d1c" }}>
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ color: "rgba(255,255,255,0.1)" }} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
      <p
        className="text-[10px] font-inter tracking-widest uppercase text-center px-8"
        style={{ color: "rgba(255,255,255,0.18)", letterSpacing: "0.12em" }}
      >
        Photo coming soon
      </p>
    </div>
  );
}

function ImagePlaceholderIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "rgba(255,255,255,0.15)" }} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

function ConditionBadge({ condition }: { condition: string }) {
  if (condition === "New") {
    return (
      <span
        className="text-[10px] font-outfit font-semibold px-2 py-0.5 rounded-full"
        style={{
          background: "rgba(34,197,94,0.1)",
          border: "1px solid rgba(34,197,94,0.2)",
          color: "#4ade80",
        }}
      >
        New
      </span>
    );
  }
  const label = condition.replace("Preloved — ", "");
  return (
    <span
      className="text-[10px] font-outfit font-semibold px-2 py-0.5 rounded-full"
      style={{
        background: "rgba(245,158,11,0.1)",
        border: "1px solid rgba(245,158,11,0.18)",
        color: "#fbbf24",
      }}
    >
      Preloved · {label}
    </span>
  );
}

function StockBadge({ status }: { status: string }) {
  if (status === "In Stock") {
    return (
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
        <span className="text-[11px] font-inter" style={{ color: "#4ade80" }}>In Stock</span>
      </div>
    );
  }
  if (status === "Low Stock") {
    return (
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        <span className="text-[11px] font-inter" style={{ color: "#fbbf24" }}>Low Stock</span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#3d4e60" }} />
      <span className="text-[11px] font-inter" style={{ color: "#3d4e60" }}>Sold Out</span>
    </div>
  );
}
