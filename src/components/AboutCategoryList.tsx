"use client";

import Link from "next/link";

// ============================================================
// DAVENUE — AboutCategoryList (Client Component)
// Extracted to allow hover event handlers in Server-rendered About page
// ============================================================

const CATEGORIES = [
  {
    name: "Fragrance",
    desc: "From everyday EDTs to special-occasion extraits. Every bottle is described with top/heart/base notes, longevity, and usage context.",
    href: "/products?category=Fragrance",
  },
  {
    name: "Preloved Finds",
    desc: "Used electronics, accessories, and fashion items — all with full honest condition reports. Defects listed clearly. No guessing.",
    href: "/products?category=Preloved+Finds",
  },
  {
    name: "Tech & Accessories",
    desc: "Cables, chargers, desk accessories, and gadgets. Functional, practical, and worth every rupiah.",
    href: "/products?category=Tech+%26+Accessories",
  },
  {
    name: "Style Essentials",
    desc: "Wallets, grooming kits, and everyday carry items. The kind of things that quietly elevate your daily routine.",
    href: "/products?category=Style+Essentials",
  },
  {
    name: "Limited Deals",
    desc: "Time-limited drops at unexpectedly good prices. These don't last — check back often.",
    href: "/products?category=Limited+Deals",
  },
];

export default function AboutCategoryList() {
  return (
    <div className="space-y-4">
      {CATEGORIES.map((cat, i) => (
        <Link
          key={cat.name}
          href={cat.href}
          className="flex items-center gap-6 p-5 rounded-2xl group transition-all duration-300"
          style={{
            background: "rgba(6,18,40,0.5)",
            border: "1px solid rgba(30,109,255,0.08)",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "rgba(30,109,255,0.25)";
            el.style.background = "rgba(6,18,40,0.8)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.borderColor = "rgba(30,109,255,0.08)";
            el.style.background = "rgba(6,18,40,0.5)";
          }}
          aria-label={`Browse ${cat.name} products`}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center font-outfit font-bold text-sm flex-shrink-0"
            style={{
              background: "rgba(30,109,255,0.15)",
              color: "var(--accent-cyan)",
            }}
          >
            {i + 1}
          </div>
          <div className="flex-1">
            <h3 className="font-outfit font-semibold text-sm text-white mb-1 group-hover:text-[#4d8fff] transition-colors">
              {cat.name}
            </h3>
            <p
              className="text-xs leading-relaxed"
              style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}
            >
              {cat.desc}
            </p>
          </div>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: "var(--accent-cyan)" }}
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      ))}
    </div>
  );
}
