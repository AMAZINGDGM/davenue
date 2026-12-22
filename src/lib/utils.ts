// ============================================================
// DAVENUE — Utility Functions
// ============================================================

/**
 * Format a number as Indonesian Rupiah (IDR)
 * Output examples: Rp99.000, Rp1.299.000, Rp249.000
 *
 * @param amount - Amount in IDR (integer, e.g. 99000)
 * @returns Formatted string like "Rp99.000"
 */
export function formatPrice(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("Rp", "Rp");
}

/**
 * Calculate discount percentage between original and sale price
 * @returns Whole number percentage, e.g. 28
 */
export function getDiscountPercent(
  price: number,
  originalPrice: number
): number {
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Truncate text to a given character limit with ellipsis
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "...";
}

/**
 * Generate a CSS class string for condition badges
 */
export function getConditionBadgeClass(condition: string): string {
  if (condition === "New") return "badge-new";
  if (condition.startsWith("Preloved")) return "badge-preloved";
  return "badge-new";
}

/**
 * Generate a CSS class for stock status badges
 */
export function getStockBadgeClass(status: string): string {
  if (status === "In Stock") return "badge-new";
  if (status === "Low Stock") return "badge-low-stock";
  return "badge-sold-out";
}

/**
 * Smoothly scroll to a section by ID
 */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/**
 * Join classnames conditionally (simple cn utility)
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
