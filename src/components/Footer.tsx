"use client";

import Link from "next/link";
import LogoImage from "@/components/LogoImage";

// ============================================================
// DAVENUE — Footer
// Logo: public/davenue-logo.png  ← place your logo here
// EDIT: Update social links when ready
// ============================================================

const SHOPEE_URL = "https://id.shp.ee/zPWKvcQz";
const INSTAGRAM_URL = "https://instagram.com/davenue.official"; // EDIT: real URL
const TIKTOK_URL = "https://tiktok.com/@davenue.official";      // EDIT: real URL

const categories = [
  { label: "Fragrance", href: "/products?category=Fragrance" },
  { label: "Preloved Finds", href: "/products?category=Preloved+Finds" },
  { label: "Tech & Accessories", href: "/products?category=Tech+%26+Accessories" },
  { label: "Style Essentials", href: "/products?category=Style+Essentials" },
  { label: "Limited Deals", href: "/products?category=Limited+Deals" },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// ── Shared glow handlers for footer text links ──
function footerLinkEnter(e: React.MouseEvent<HTMLAnchorElement> | React.FocusEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  el.style.color = "#c8d8ec";
  el.style.textShadow = "0 0 10px rgba(180,210,255,0.25)";
}
function footerLinkLeave(e: React.MouseEvent<HTMLAnchorElement> | React.FocusEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  el.style.color = "#6a7e94";
  el.style.textShadow = "none";
}

// ── Social icon button glow handlers ──
function socialEnter(e: React.MouseEvent<HTMLAnchorElement> | React.FocusEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  el.style.color = "#b8d0ec";
  el.style.borderColor = "rgba(100,160,255,0.3)";
  el.style.background = "rgba(80,130,240,0.08)";
  el.style.boxShadow = "0 0 14px rgba(80,130,240,0.15), 0 0 0 1px rgba(100,160,255,0.08) inset";
}
function socialLeave(e: React.MouseEvent<HTMLAnchorElement> | React.FocusEvent<HTMLAnchorElement>) {
  const el = e.currentTarget;
  el.style.color = "#5e6e82";
  el.style.borderColor = "rgba(255,255,255,0.08)";
  el.style.background = "rgba(255,255,255,0.04)";
  el.style.boxShadow = "none";
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "#040810",
        borderTop: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ── Brand Column ── */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex mb-6" aria-label="Davenue home">
              <LogoImage height={36} width={180} />
            </Link>

            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "#6a7e94", fontFamily: "Inter, sans-serif", lineHeight: 1.75 }}
            >
              Curated lifestyle products — fragrance, preloved finds, tech accessories,
              and style essentials. All sold through Shopee Indonesia.
            </p>

            {/* ── Social icons ── */}
            <div className="flex gap-2">
              {/* Instagram */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Davenue on Instagram"
                id="footer-instagram"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "9px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#5e6e82",
                  transition: "all 0.25s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={socialEnter}
                onMouseLeave={socialLeave}
              >
                <InstagramIcon />
              </a>

              {/* TikTok */}
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Davenue on TikTok"
                id="footer-tiktok"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "9px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#5e6e82",
                  transition: "all 0.25s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={socialEnter}
                onMouseLeave={socialLeave}
              >
                <TikTokIcon />
              </a>

              {/* Shopee icon */}
              <a
                href={SHOPEE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Davenue on Shopee"
                id="footer-shopee-icon"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "9px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(238,77,45,0.1)",
                  border: "1px solid rgba(238,77,45,0.2)",
                  color: "#EE4D2D",
                  transition: "all 0.25s ease",
                  textDecoration: "none",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "rgba(238,77,45,0.2)";
                  el.style.borderColor = "rgba(238,77,45,0.45)";
                  el.style.boxShadow = "0 0 14px rgba(238,77,45,0.2)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "rgba(238,77,45,0.1)";
                  el.style.borderColor = "rgba(238,77,45,0.2)";
                  el.style.boxShadow = "none";
                }}
              >
                <CartIcon />
              </a>
            </div>
          </div>

          {/* ── Navigation Links ── */}
          <div>
            <h3
              className="text-xs font-outfit font-semibold tracking-[0.12em] uppercase mb-5"
              style={{ color: "#506070" }}
            >
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      color: "#6a7e94",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.875rem",
                      textDecoration: "none",
                      display: "inline-block",
                      transition: "color 0.22s ease, text-shadow 0.22s ease",
                    }}
                    onMouseEnter={footerLinkEnter}
                    onMouseLeave={footerLinkLeave}
                    onFocus={footerLinkEnter}
                    onBlur={footerLinkLeave}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Category Links ── */}
          <div>
            <h3
              className="text-xs font-outfit font-semibold tracking-[0.12em] uppercase mb-5"
              style={{ color: "#506070" }}
            >
              Categories
            </h3>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    style={{
                      color: "#6a7e94",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "0.875rem",
                      textDecoration: "none",
                      display: "inline-block",
                      transition: "color 0.22s ease, text-shadow 0.22s ease",
                    }}
                    onMouseEnter={footerLinkEnter}
                    onMouseLeave={footerLinkLeave}
                    onFocus={footerLinkEnter}
                    onBlur={footerLinkLeave}
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Shop CTA ── */}
          <div>
            <h3
              className="text-xs font-outfit font-semibold tracking-[0.12em] uppercase mb-5"
              style={{ color: "#506070" }}
            >
              Shop
            </h3>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: "#6a7e94", fontFamily: "Inter, sans-serif", lineHeight: 1.75 }}
            >
              All Davenue products are sold through Shopee Indonesia with full
              buyer protection.
            </p>
            <a
              href={SHOPEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              id="footer-shopee-cta"
              aria-label="Shop on Shopee Indonesia"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.875rem",
                fontWeight: 600,
                fontFamily: "Inter, sans-serif",
                padding: "10px 18px",
                borderRadius: "10px",
                background: "#EE4D2D",
                color: "white",
                textDecoration: "none",
                border: "1px solid transparent",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.background = "#ff5f3f";
                el.style.boxShadow = "0 0 20px rgba(238,77,45,0.3), 0 4px 12px rgba(238,77,45,0.2)";
                el.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.background = "#EE4D2D";
                el.style.boxShadow = "none";
                el.style.transform = "translateY(0)";
              }}
              onMouseDown={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0) scale(0.98)";
              }}
              onMouseUp={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-1px) scale(1)";
              }}
            >
              <CartIcon />
              Shop on Shopee
            </a>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div
        className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-5"
        style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs"
            style={{ color: "#506070", fontFamily: "Inter, sans-serif" }}
          >
            © {currentYear} Davenue. All rights reserved.
          </p>
          <p
            className="text-xs"
            style={{ color: "#506070", fontFamily: "Inter, sans-serif" }}
          >
            Shopee Indonesia · No direct payment
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── Icons ──

function CartIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.23 8.23 0 004.82 1.54V6.78a4.85 4.85 0 01-1.05-.09z" />
    </svg>
  );
}
