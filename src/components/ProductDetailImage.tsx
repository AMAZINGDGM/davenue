"use client";

import { useState } from "react";

// ============================================================
// DAVENUE — ProductDetailImage
// Client component for the product detail page image area.
// Handles missing images gracefully with onError state.
//
// HOW TO ADD YOUR PRODUCT PHOTO:
// 1. Place image at: public/products/product-1.png
// 2. Update "image" field in src/data/products.ts
// 3. The photo appears automatically — no code change needed
// ============================================================

interface ProductDetailImageProps {
  src: string;
  alt: string;
}

export default function ProductDetailImage({ src, alt }: ProductDetailImageProps) {
  const [imgError, setImgError] = useState(false);

  if (!imgError && src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-contain p-8"
        onError={() => setImgError(true)}
        loading="eager"
      />
    );
  }

  // Clean placeholder
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ color: "rgba(255,255,255,0.18)" }}
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      </div>
      <p
        className="text-xs font-inter tracking-[0.15em] uppercase text-center px-8"
        style={{ color: "rgba(255,255,255,0.15)" }}
      >
        Product image coming soon
      </p>
    </div>
  );
}
