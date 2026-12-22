"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, ALL_CATEGORIES, type ProductCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

// ============================================================
// DAVENUE — ProductGrid Component
// Full product listing with search, category/condition filters
// ============================================================

type ConditionFilter = "All" | "New" | "Preloved";

interface ProductGridProps {
  defaultCategory?: ProductCategory | null;
  showFilters?: boolean;
  limit?: number;
}

export default function ProductGrid({
  defaultCategory = null,
  showFilters = true,
  limit,
}: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProductCategory | null>(defaultCategory);
  const [conditionFilter, setConditionFilter] = useState<ConditionFilter>("All");
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    // Category filter
    if (activeCategory) {
      list = list.filter((p) => p.category === activeCategory);
    }

    // Condition filter
    if (conditionFilter === "New") {
      list = list.filter((p) => !p.isPreloved);
    } else if (conditionFilter === "Preloved") {
      list = list.filter((p) => p.isPreloved);
    }

    // Featured filter
    if (featuredOnly) {
      list = list.filter((p) => p.isFeatured);
    }

    // Search filter (name, description, category, tags)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (limit) return list.slice(0, limit);
    return list;
  }, [searchQuery, activeCategory, conditionFilter, featuredOnly, limit]);

  return (
    <div>
      {showFilters && (
        <div className="mb-10 space-y-5">
          {/* Search bar — clean, minimal, no icon overlap */}
          <div style={{ position: "relative", maxWidth: "420px" }}>
            {/* Search icon — precisely positioned, never overlaps */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                top: "50%",
                left: "14px",
                transform: "translateY(-50%)",
                pointerEvents: "none",
                display: "flex",
                alignItems: "center",
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ color: "#506070" }}
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search products…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
              id="product-search"
              style={{
                display: "block",
                width: "100%",
                paddingTop: "11px",
                paddingBottom: "11px",
                paddingLeft: "42px",
                paddingRight: "16px",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: "10px",
                color: "var(--text-primary)",
                fontFamily: "Inter, sans-serif",
                fontSize: "0.875rem",
                outline: "none",
                transition: "border-color 0.2s ease, box-shadow 0.2s ease",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
                e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,109,255,0.06)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)";
                e.currentTarget.style.boxShadow = "none";
              }}
            />
          </div>

          {/* Category filter tabs */}
          <div className="flex flex-wrap gap-2">
            <FilterTab
              label="All"
              active={activeCategory === null}
              onClick={() => setActiveCategory(null)}
            />
            {ALL_CATEGORIES.map((cat) => (
              <FilterTab
                key={cat}
                label={cat}
                active={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
              />
            ))}
          </div>

          {/* Secondary filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Condition filter */}
            <div
              className="flex rounded-xl overflow-hidden"
              style={{ border: "1px solid rgba(30,109,255,0.15)" }}
            >
              {(["All", "New", "Preloved"] as ConditionFilter[]).map((cond) => (
                <button
                  key={cond}
                  onClick={() => setConditionFilter(cond)}
                  className="px-4 py-2 text-xs font-outfit font-semibold tracking-wide transition-all duration-200"
                  style={{
                    background:
                      conditionFilter === cond
                        ? "rgba(30,109,255,0.2)"
                        : "transparent",
                    color:
                      conditionFilter === cond
                        ? "#4d8fff"
                        : "var(--text-muted)",
                    borderRight:
                      cond !== "Preloved"
                        ? "1px solid rgba(30,109,255,0.15)"
                        : "none",
                  }}
                  aria-pressed={conditionFilter === cond}
                  id={`condition-filter-${cond.toLowerCase()}`}
                >
                  {cond}
                </button>
              ))}
            </div>

            {/* Featured toggle */}
            <button
              onClick={() => setFeaturedOnly(!featuredOnly)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-outfit font-semibold tracking-wide transition-all duration-200"
              style={{
                background: featuredOnly
                  ? "rgba(255,255,255,0.08)"
                  : "transparent",
                border: featuredOnly
                  ? "1px solid rgba(255,255,255,0.2)"
                  : "1px solid rgba(255,255,255,0.08)",
                color: featuredOnly ? "white" : "var(--text-muted)",
              }}
              aria-pressed={featuredOnly}
              id="featured-filter-toggle"
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill={featuredOnly ? "white" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0 }}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
              Featured Only
            </button>

            {/* Result count */}
            <span
              className="text-xs ml-auto"
              style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}
            >
              {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      )}

      {/* Grid */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <EmptyState onReset={() => {
            setSearchQuery("");
            setActiveCategory(null);
            setConditionFilter("All");
            setFeaturedOnly(false);
          }} />
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterTab({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 rounded-xl text-xs font-outfit font-semibold tracking-wide transition-all duration-200"
      style={{
        background: active ? "rgba(30,109,255,0.2)" : "transparent",
        border: active
          ? "1px solid rgba(30,109,255,0.4)"
          : "1px solid rgba(30,109,255,0.1)",
        color: active ? "white" : "var(--text-muted)",
      }}
      aria-pressed={active}
      id={`category-filter-${label.toLowerCase().replace(/\s+/g, "-").replace(/[&]/g, "and")}`}
    >
      {label}
    </button>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-24 gap-6 text-center"
    >
      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "rgba(255,255,255,0.2)" }} aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-outfit font-semibold text-white mb-2">
          No products found
        </h3>
        <p className="text-sm" style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}>
          Try adjusting your filters or search term.
        </p>
      </div>
      <button
        onClick={onReset}
        className="btn-outline text-sm py-2.5 px-6"
        id="reset-filters-button"
      >
        Reset Filters
      </button>
    </motion.div>
  );
}
