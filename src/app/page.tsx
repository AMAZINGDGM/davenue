import type { Metadata } from "next";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import CategorySection from "@/components/CategorySection";
import TrustBadge from "@/components/TrustBadge";
import DavenueFinder from "@/components/DavenueFinder";
import ProductCard from "@/components/ProductCard";
import HomeSocialLinks from "@/components/HomeSocialLinks";
import { getFeaturedProducts } from "@/data/products";
import Link from "next/link";

// ============================================================
// DAVENUE — Home Page
// All 10 home sections as specified in the brief
// EDIT: Replace SHOPEE_URL with your real store link
// ============================================================

// EDIT: Your real Shopee store link
const SHOPEE_URL = "https://id.shp.ee/zPWKvcQz";

export const metadata: Metadata = {
  title: "Davenue — Your Avenue to Everyday Luxury",
  description:
    "Davenue adalah toko lifestyle premium di Indonesia. Temukan parfum, preloved, aksesoris tech, dan style essentials pilihan terbaik. Beli di Shopee Indonesia.",
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div style={{ background: "var(--bg-primary)" }}>
      {/* ════════════════════════════════════════════
          SECTION 1: Cinematic Hero
          ════════════════════════════════════════════ */}
      <Hero />

      {/* ════════════════════════════════════════════
          SECTION 2: Brand Statement
          ════════════════════════════════════════════ */}
      <section
        id="brand-statement"
        className="section-pad relative"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <div className="space-y-5">
            <span
              className="text-xs font-inter tracking-[0.22em] uppercase"
              style={{ color: "#5e7a94" }}
            >
              Why Davenue
            </span>

            <p
              className="font-outfit font-bold leading-tight"
              style={{
                fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
                color: "white",
                letterSpacing: "-0.01em",
              }}
            >
              Every product is chosen carefully.
              <br />
              <span style={{ color: "#8a9ab8", fontWeight: 500 }}>
                No filler. No guessing.
              </span>
            </p>

            <p
              className="text-base max-w-xl mx-auto leading-relaxed"
              style={{
                color: "#6a8098",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Davenue is a small curated store based in Indonesia. We sell fragrance,
              preloved finds, tech accessories, and style essentials — each listed
              with full details and honest condition notes. Everything ships through
              Shopee with buyer protection.
            </p>

            <div
              className="w-16 h-px mx-auto"
              style={{
                background: "rgba(255,255,255,0.08)",
              }}
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 3: Featured Products
          ════════════════════════════════════════════ */}
      <section id="featured-products" className="section-pad relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Handpicked for You"
            title="Featured Products"
            subtitle="Our top picks across all categories — curated, honest, and ready to explore."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/products"
              className="btn-outline"
              id="homepage-browse-all-products"
              aria-label="Browse all Davenue products"
            >
              Browse All Products →
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 4: Product Categories
          ════════════════════════════════════════════ */}
      <section
        id="categories"
        className="section-pad"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Shop by Category"
            title="What Are You Looking For?"
            subtitle="Five curated categories, each with its own personality and purpose."
          />
          <CategorySection />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 5: Davenue Finder
          ════════════════════════════════════════════ */}
      <section id="davenue-finder" className="section-pad relative overflow-hidden">
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(30,109,255,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionTitle
            eyebrow="Find Your Match"
            title="Davenue Finder"
            subtitle="Answer 4 quick questions and we'll match you with the right product for your style, need, and budget."
          />
          <DavenueFinder />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 6: Why Choose Davenue
          ════════════════════════════════════════════ */}
      <section
        id="why-davenue"
        className="section-pad"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Our Principles"
            title="What We Stand For"
            subtitle="Four things we never compromise on."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <TrustBadge
              index={0}
              icon={<CuratedIcon />}
              title="Curated Selection"
              description="Every product is personally chosen. We don't list everything — we list what's worth your money."
            />
            <TrustBadge
              index={1}
              icon={<HonestIcon />}
              title="Radical Honesty"
              description="Real conditions. Real defect notes. No surprises when your order arrives. We tell you exactly what you're getting."
            />
            <TrustBadge
              index={2}
              icon={<ShopeeIcon />}
              title="Shopee Secured"
              description="All purchases go through Shopee Indonesia's buyer protection system. Your money is safe — always."
            />
            <TrustBadge
              index={3}
              icon={<ValueIcon />}
              title="Real Value"
              description="Premium quality at honest prices. Whether it's a new fragrance or a preloved gadget — value is non-negotiable."
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 7: Preloved Trust & Honesty
          ════════════════════════════════════════════ */}
      <section id="preloved-trust" className="section-pad relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl p-8 sm:p-12 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(6,18,40,0.9) 0%, rgba(10,22,48,0.95) 100%)",
              border: "1px solid rgba(176,196,216,0.12)",
            }}
          >
            {/* Background accent */}
            <div
              className="absolute -right-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse, rgba(255,152,0,0.06) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
              <div>
                <span
                  className="text-xs font-outfit font-semibold tracking-[0.3em] uppercase mb-4 block"
                  style={{ color: "#ffb74d" }}
                >
                  Our Preloved Promise
                </span>
                <h2
                  className="font-outfit font-bold text-3xl sm:text-4xl text-white mb-6"
                  style={{ letterSpacing: "-0.01em", lineHeight: 1.2 }}
                >
                  Preloved Doesn&apos;t Mean
                  <br />
                  <span
                    style={{
                      background: "linear-gradient(135deg, #ffb74d, #ff8a65)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Guessing Game.
                  </span>
                </h2>
                <p
                  className="text-base leading-relaxed mb-6"
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  We believe that buying preloved should feel just as confident as
                  buying new. That&apos;s why every preloved listing on Davenue
                  includes a full honest condition report — what&apos;s perfect,
                  what&apos;s worn, and what doesn&apos;t work. No hidden surprises.
                </p>

                <Link
                  href="/products?category=Preloved+Finds"
                  className="btn-outline"
                  id="homepage-browse-preloved"
                  aria-label="Browse preloved finds"
                >
                  Browse Preloved Finds
                </Link>
              </div>

              <div className="space-y-3">
                {[
                  {
                    label: "Condition Grade",
                    example: "Preloved — Good",
                    color: "#ffb74d",
                  },
                  {
                    label: "Honest Defect Notes",
                    example: "Left earbud does not work, right side functions normally",
                    color: "#ff8a65",
                  },
                  {
                    label: "What's Included",
                    example: "Original case + USB-C cable. No original box.",
                    color: "#4fc3f7",
                  },
                  {
                    label: "Reason for Selling",
                    example: "Personal item, no longer used",
                    color: "#80deea",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex gap-4 p-4 rounded-xl"
                    style={{
                      background: "rgba(6,18,40,0.6)",
                      border: "1px solid rgba(30,109,255,0.08)",
                    }}
                  >
                    <div
                      className="w-1 rounded-full flex-shrink-0"
                      style={{ background: item.color }}
                    />
                    <div>
                      <p
                        className="text-[10px] font-outfit font-semibold tracking-[0.15em] uppercase mb-1"
                        style={{ color: item.color }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-sm"
                        style={{
                          color: "var(--text-secondary)",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {item.example}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 8: Shopee Trust Section
          ════════════════════════════════════════════ */}
      <section
        id="shopee-trust"
        className="section-pad"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <SectionTitle
            eyebrow="Safe Shopping"
            title="All Purchases on Shopee"
            subtitle="We don't handle payments. Every purchase goes through Shopee Indonesia's secure buyer protection system."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
            {[
              {
                icon: <ShieldIcon />,
                title: "Buyer Protection",
                desc: "Shopee's official buyer protection covers every order.",
              },
              {
                icon: <ReturnIcon />,
                title: "Easy Returns",
                desc: "Handled through Shopee's standard return process.",
              },
              {
                icon: <LockIcon />,
                title: "Secure Payment",
                desc: "Bank transfer, e-wallet, COD — all through Shopee.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col items-center gap-4 p-6 rounded-2xl"
                style={{
                  background: "#060d1c",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="font-outfit font-semibold text-sm text-white">
                  {item.title}
                </h3>
                <p
                  className="text-xs leading-relaxed text-center"
                  style={{
                    color: "#4a6080",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <a
            href={SHOPEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shopee"
            id="homepage-shopee-trust-cta"
            aria-label="Visit Davenue on Shopee Indonesia"
          >
            <CartIcon size={16} />
            Shop on Shopee
          </a>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 9: Social Coming Soon
          ════════════════════════════════════════════ */}
      <section id="social-coming-soon" className="section-pad">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <SectionTitle
            eyebrow="Follow Us"
            title="Coming to Social Media"
            subtitle="We're building our community. Follow Davenue on Instagram and TikTok for upcoming drops, behind-the-scenes, and exclusive deals."
          />

          <HomeSocialLinks />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SECTION 10: Final CTA
          ════════════════════════════════════════════ */}
      <section
        id="final-cta"
        className="section-pad relative overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        {/* Background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(30,109,255,0.12) 0%, transparent 70%)",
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

        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <span
            className="text-xs font-inter tracking-[0.22em] uppercase mb-6 block"
            style={{ color: "#3d4e60" }}
          >
            Start shopping
          </span>

          <h2
            className="font-outfit font-bold text-white mb-5"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.2rem)",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
            }}
          >
            Browse the full collection.
          </h2>

          <p
            className="text-base mb-10 leading-relaxed"
            style={{
              color: "#4a6080",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Fragrance, preloved finds, tech, and style essentials —
            all with clear condition notes and Shopee checkout.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/products"
              className="btn-primary"
              id="homepage-final-cta-explore"
              aria-label="Explore the full Davenue collection"
            >
              Explore Collection
              <ArrowIcon />
            </Link>
            <a
              href={SHOPEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shopee"
              id="homepage-final-cta-shopee"
              aria-label="Shop Davenue on Shopee Indonesia"
            >
              <CartIcon size={15} />
              Visit Shopee Store
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// ── Trust badge icons — refined 1.5px line style, steel-blue tone ──
// Curated Selection: gem / faceted diamond
function CuratedIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#9aafca" }} aria-hidden="true">
      <path d="M6 4h12l3 5-9 11L3 9l3-5z" />
      <path d="M3 9h18" />
      <path d="M10 4l2 5 2-5" />
    </svg>
  );
}

// Radical Honesty: open eye
function HonestIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#9aafca" }} aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// Shopee Secured: shield with checkmark
function ShopeeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#9aafca" }} aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

// Real Value: balance scale / weighing
function ValueIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#9aafca" }} aria-hidden="true">
      <line x1="12" y1="3" x2="12" y2="20" />
      <path d="M5 20h14" />
      <path d="M3 8l4.5 7H3l4.5-7z" />
      <path d="M21 8l-4.5 7h9l-4.5-7z" />
    </svg>
  );
}

function CartIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

// ── Trust section icons — consistent line style ──

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#6a7a9e" }} aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function ReturnIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#6a7a9e" }} aria-hidden="true">
      <polyline points="1 4 1 10 7 10" />
      <path d="M3.51 15a9 9 0 1 0 .49-3.51" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: "#6a7a9e" }} aria-hidden="true">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
