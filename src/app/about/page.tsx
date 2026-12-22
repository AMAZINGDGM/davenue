import type { Metadata } from "next";
import Link from "next/link";
import AboutCategoryList from "@/components/AboutCategoryList";

// ============================================================
// DAVENUE — About Page
// Brand story, mission, multi-category overview, preloved
// commitment, and Shopee partnership
// ============================================================

export const metadata: Metadata = {
  title: "About",
  description:
    "Tentang Davenue — toko lifestyle premium yang menjual produk pilihan dengan kejujuran, gaya, dan kepercayaan. Belanja di Shopee Indonesia.",
};

// EDIT: Your real Shopee store link
const SHOPEE_URL = "https://id.shp.ee/zPWKvcQz";

export default function AboutPage() {
  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh" }}>
      {/* ── Hero Header ── */}
      <div
        className="relative overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(30,109,255,0.18) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(30,109,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(30,109,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 text-center">
          <span
            className="text-xs font-outfit font-semibold tracking-[0.3em] uppercase mb-6 block"
            style={{ color: "var(--accent-cyan)" }}
          >
            About Davenue
          </span>
          <h1
            className="font-outfit font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6"
            style={{ letterSpacing: "-0.02em", lineHeight: 1.1 }}
          >
            Your Avenue to
            <br />
            <span className="gradient-text-cyan">Everyday Luxury</span>
          </h1>
          <div className="w-16 h-[2px] rounded-full mx-auto mb-6" style={{ background: "linear-gradient(90deg, #1e6dff, #00d4ff)" }} />
          <p
            className="text-lg max-w-2xl mx-auto leading-relaxed"
            style={{
              color: "var(--text-muted)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            We curate selected lifestyle products — presented with style,
            listed with honesty, and available on Shopee Indonesia.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {/* ── Brand Story ── */}
        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span
                className="text-xs font-outfit font-semibold tracking-[0.25em] uppercase mb-4 block"
                style={{ color: "var(--accent-cyan)" }}
              >
                Our Story
              </span>
              <h2
                className="font-outfit font-bold text-3xl text-white mb-6"
                style={{ letterSpacing: "-0.01em" }}
              >
                Curated for People Who Care About What They Buy
              </h2>
              <div
                className="space-y-4 text-sm leading-relaxed"
                style={{
                  color: "var(--text-muted)",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                <p>
                  Davenue was built with one simple belief: great products
                  shouldn&apos;t be hard to find, and buying them should feel
                  confident — not like a gamble.
                </p>
                <p>
                  We started as a small curated store on Shopee Indonesia,
                  and this website is our official brand home — a digital
                  showroom that lets you explore our catalog, understand every
                  product, and buy with full confidence.
                </p>
                <p>
                  We sell fragrance, preloved electronics, tech accessories,
                  style essentials, and limited deals. Each product is selected
                  because it offers real value — not just because it&apos;s
                  available.
                </p>
              </div>
            </div>

            {/* Visual accent block */}
            <div
              className="rounded-2xl p-8 relative overflow-hidden"
              style={{
                background: "rgba(6,18,40,0.8)",
                border: "1px solid rgba(30,109,255,0.12)",
              }}
            >
              <div
                className="absolute -right-10 -top-10 w-40 h-40 rounded-full pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse, rgba(30,109,255,0.12), transparent)",
                }}
              />
              <div className="relative z-10 space-y-6">
                {[
                  { number: "5+", label: "Product Categories", color: "#00d4ff" },
                  { number: "12+", label: "Curated Products", color: "#4d8fff" },
                  { number: "100%", label: "Honest Listings", color: "#b0c4d8" },
                  { number: "1", label: "Platform — Shopee ID", color: "#00d4ff" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 font-outfit font-black text-base"
                      style={{
                        background: "rgba(30,109,255,0.12)",
                        border: "1px solid rgba(30,109,255,0.2)",
                        color: stat.color,
                      }}
                    >
                      {stat.number}
                    </div>
                    <span
                      className="text-sm"
                      style={{
                        color: "var(--text-secondary)",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Mission & Values ── */}
        <section>
          <div className="text-center mb-12">
            <span
              className="text-xs font-outfit font-semibold tracking-[0.25em] uppercase mb-4 block"
              style={{ color: "var(--accent-cyan)" }}
            >
              Mission & Values
            </span>
            <h2
              className="font-outfit font-bold text-3xl text-white"
              style={{ letterSpacing: "-0.01em" }}
            >
              What We Stand For
            </h2>
            <div className="w-16 h-[2px] rounded-full mx-auto mt-4" style={{ background: "linear-gradient(90deg, #1e6dff, #00d4ff)" }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              {
                icon: "✦",
                title: "Curation Over Volume",
                desc: "We don't list thousands of products. We select dozens — and make each one worth your attention.",
              },
              {
                icon: "◈",
                title: "Transparency Always",
                desc: "New or preloved — you get the full picture. Condition, defects, reason for selling. No surprises.",
              },
              {
                icon: "◎",
                title: "Value You Can Feel",
                desc: "Premium presentation doesn't mean premium price. We bring luxury-feel products at honest prices.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl flex flex-col gap-4"
                style={{
                  background: "rgba(6,18,40,0.6)",
                  border: "1px solid rgba(30,109,255,0.1)",
                }}
              >
                <span
                  className="text-2xl"
                  style={{ color: "var(--accent-cyan)", opacity: 0.6 }}
                >
                  {item.icon}
                </span>
                <h3 className="font-outfit font-bold text-base text-white">
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Categories Overview ── */}
        <section>
          <div className="text-center mb-12">
            <span
              className="text-xs font-outfit font-semibold tracking-[0.25em] uppercase mb-4 block"
              style={{ color: "var(--accent-cyan)" }}
            >
              What We Sell
            </span>
            <h2
              className="font-outfit font-bold text-3xl text-white mb-4"
              style={{ letterSpacing: "-0.01em" }}
            >
              Five Categories, One Standard
            </h2>
            <p
              className="text-base max-w-xl mx-auto"
              style={{
                color: "var(--text-muted)",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Every category follows the same Davenue standard: honest
              listings, real value, and a premium presentation.
            </p>
            <div className="w-16 h-[2px] rounded-full mx-auto mt-4" style={{ background: "linear-gradient(90deg, #1e6dff, #00d4ff)" }} />
          </div>

          <AboutCategoryList />
        </section>

        {/* ── Preloved Commitment ── */}
        <section
          className="rounded-3xl p-8 sm:p-12 relative overflow-hidden"
          style={{
            background: "rgba(6,18,40,0.8)",
            border: "1px solid rgba(255,152,0,0.15)",
          }}
        >
          <span
            className="text-xs font-outfit font-semibold tracking-[0.25em] uppercase mb-4 block"
            style={{ color: "#ffb74d" }}
          >
            The Preloved Commitment
          </span>
          <h2
            className="font-outfit font-bold text-2xl sm:text-3xl mb-6"
            style={{
              color: "white",
              letterSpacing: "-0.01em",
            }}
          >
            We Tell You Everything. Always.
          </h2>
          <p
            className="text-sm sm:text-base leading-relaxed max-w-2xl"
            style={{
              color: "var(--text-muted)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            When a product is preloved, we treat honesty as our highest value. That means
            clear condition grades, explicit defect notes, what&apos;s included,
            what&apos;s not, and why we&apos;re selling it. You deserve to know exactly what
            you&apos;re getting — and we deliver that, every single time.
          </p>
        </section>

        {/* ── Shopee Partnership ── */}
        <section className="text-center">
          <div
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full mb-8"
            style={{
              background: "rgba(255,87,34,0.08)",
              border: "1px solid rgba(255,87,34,0.2)",
            }}
          >
            <ShopeeIcon />
            <span
              className="text-xs font-outfit font-semibold tracking-wide"
              style={{ color: "#ff7043" }}
            >
              All Products Available on Shopee Indonesia
            </span>
          </div>

          <h2
            className="font-outfit font-bold text-3xl text-white mb-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            Shop with Confidence
          </h2>
          <p
            className="text-base mb-8 max-w-xl mx-auto leading-relaxed"
            style={{
              color: "var(--text-muted)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            This website is our official brand catalog. All purchases go through
            Shopee Indonesia&apos;s secure buyer protection system — no direct
            payments, no risk, full Shopee guarantee.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={SHOPEE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shopee"
              id="about-shopee-cta"
              aria-label="Visit Davenue on Shopee Indonesia"
            >
              <ShopeeIcon />
              Visit Our Shopee Store
            </a>
            <Link
              href="/products"
              className="btn-outline"
              id="about-browse-products"
              aria-label="Browse Davenue product catalog"
            >
              Browse Catalog
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function ShopeeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#ff7043" }} aria-hidden="true">
      <path d="M12 2C9.2 2 7 4.2 7 7H4L3 22h18L20 7h-3c0-2.8-2.2-5-5-5zm0 2c1.7 0 3 1.3 3 3H9c0-1.7 1.3-3 3-3zm-6 5h12l.8 11H5.2L6 9z" />
    </svg>
  );
}
