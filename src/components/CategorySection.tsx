"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { type ProductCategory } from "@/data/products";

// ============================================================
// DAVENUE — CategorySection
// Clean SVG icons — no abstract symbols, no emoji
// Each icon is a proper line icon that clearly represents its category
// ============================================================

const categories: {
  name: ProductCategory;
  description: string;
  icon: React.ReactNode;
  href: string;
  accentColor: string;
}[] = [
  {
    name: "Fragrance",
    description: "Curated EDPs, EDTs, and Extraits. Day wear to evening.",
    icon: <FragranceIcon />,
    href: "/products?category=Fragrance",
    accentColor: "rgba(147,112,219,0.15)",
  },
  {
    name: "Preloved Finds",
    description: "Full condition notes. No guessing. Real savings.",
    icon: <PrelovedIcon />,
    href: "/products?category=Preloved+Finds",
    accentColor: "rgba(245,158,11,0.12)",
  },
  {
    name: "Tech & Accessories",
    description: "Cables, chargers, gadgets, and desk essentials.",
    icon: <TechIcon />,
    href: "/products?category=Tech+%26+Accessories",
    accentColor: "rgba(56,189,248,0.12)",
  },
  {
    name: "Style Essentials",
    description: "Wallets, grooming kits, and everyday carry items.",
    icon: <StyleIcon />,
    href: "/products?category=Style+Essentials",
    accentColor: "rgba(176,196,216,0.1)",
  },
  {
    name: "Limited Deals",
    description: "Time-limited drops at unexpectedly good prices.",
    icon: <DealsIcon />,
    href: "/products?category=Limited+Deals",
    accentColor: "rgba(251,146,60,0.12)",
  },
];

export default function CategorySection() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {categories.map((cat, index) => (
        <motion.div
          key={cat.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: index * 0.08 }}
        >
          <Link
            href={cat.href}
            className="group relative flex flex-col p-6 rounded-xl h-full min-h-[180px] overflow-hidden"
            style={{
              background: "#060d1c",
              border: "1px solid rgba(255,255,255,0.07)",
              transition: "border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(255,255,255,0.13)";
              el.style.transform = "translateY(-2px)";
              el.style.boxShadow = "0 16px 40px rgba(0,0,0,0.45)";
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.borderColor = "rgba(255,255,255,0.07)";
              el.style.transform = "translateY(0)";
              el.style.boxShadow = "none";
            }}
            aria-label={`Browse ${cat.name}`}
          >
            {/* Premium hover light — soft radial from top-left */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "radial-gradient(ellipse at 0% 0%, rgba(180,210,255,0.07) 0%, transparent 65%)",
              }}
            />
            {/* Accent color tint — very subtle, category-specific */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `radial-gradient(ellipse at 100% 100%, ${cat.accentColor.replace("0.12)", "0.06)")} 0%, transparent 60%)`,
              }}
            />

            {/* Icon */}
            <div
              className="relative w-10 h-10 rounded-lg flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                color: "#8a9ab0",
              }}
            >
              {cat.icon}
            </div>

            {/* Text */}
            <div className="relative flex-1">
              <h3 className="font-outfit font-semibold text-sm text-white mb-2 transition-colors duration-300 group-hover:text-[#c8d8ec]">
                {cat.name}
              </h3>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "#6a8098", fontFamily: "Inter, sans-serif", lineHeight: 1.7 }}
              >
                {cat.description}
              </p>
            </div>

            {/* Browse indicator — appears on hover */}
            <div className="relative mt-4 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span
                className="text-xs font-inter"
                style={{ color: "#7a8fa8" }}
              >
                Browse
              </span>
              <ArrowIcon />
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

// ── Category Icons — clean 1.5px stroke SVG ──

// Fragrance: perfume bottle
function FragranceIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {/* Cap */}
      <rect x="9" y="2" width="6" height="2.5" rx="0.5" />
      {/* Neck */}
      <path d="M11 4.5v2M13 4.5v2" />
      {/* Bottle body */}
      <path d="M8 10a2 2 0 012-2h4a2 2 0 012 2v8a2 2 0 01-2 2h-4a2 2 0 01-2-2v-8z" />
      {/* Subtle horizontal line detail */}
      <line x1="8" y1="14.5" x2="16" y2="14.5" strokeOpacity="0.35" />
    </svg>
  );
}

// Preloved: price tag
function PrelovedIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
      <line x1="7" y1="7" x2="7.01" y2="7" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// Tech: chip / cpu
function TechIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="6" height="6" />
      <path d="M3 9h2M3 12h2M3 15h2M19 9h2M19 12h2M19 15h2M9 3v2M12 3v2M15 3v2M9 19v2M12 19v2M15 19v2" />
      <rect x="4" y="4" width="16" height="16" rx="2" />
    </svg>
  );
}

// Style: wallet
function StyleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12V7H5a2 2 0 010-4h14v4" />
      <path d="M3 5v14a2 2 0 002 2h16v-5" />
      <path d="M18 12a2 2 0 000 4h4v-4h-4z" />
    </svg>
  );
}

// Limited Deals: lightning bolt
function DealsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

// Arrow
function ArrowIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#7a8a9e" }} aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
