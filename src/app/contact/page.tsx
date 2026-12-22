import type { Metadata } from "next";
import ContactCard from "@/components/ContactCard";

// ============================================================
// DAVENUE — Contact Page
// Contact channels: Shopee, Instagram, TikTok, Email
// NO WHATSAPP
// EDIT: Update all links and handles when ready
// ============================================================

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Hubungi Davenue — kunjungi toko Shopee kami, follow Instagram dan TikTok, atau kirim email. Tidak ada nomor WhatsApp.",
};

// EDIT: Replace these with your real links when ready
const SHOPEE_URL = "https://id.shp.ee/zPWKvcQz"; // ✅ Real link — already set
const INSTAGRAM_URL = "https://instagram.com/davenue.official"; // EDIT: Real Instagram URL
const TIKTOK_URL = "https://tiktok.com/@davenue.official"; // EDIT: Real TikTok URL
const EMAIL = "hello@davenue.id"; // EDIT: Real email if you want to use it

export default function ContactPage() {
  return (
    <div style={{ background: "var(--bg-primary)", minHeight: "100vh" }}>
      {/* ── Header ── */}
      <div
        className="relative overflow-hidden"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% -10%, rgba(30,109,255,0.15) 0%, transparent 70%)",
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

        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 text-center">
          <span
            className="text-xs font-outfit font-semibold tracking-[0.3em] uppercase mb-6 block"
            style={{ color: "var(--accent-cyan)" }}
          >
            Get in Touch
          </span>
          <h1
            className="font-outfit font-bold text-4xl sm:text-5xl text-white mb-4"
            style={{ letterSpacing: "-0.01em" }}
          >
            Contact Davenue
          </h1>
          <div className="w-16 h-[2px] rounded-full mx-auto mb-6" style={{ background: "linear-gradient(90deg, #1e6dff, #00d4ff)" }} />
          <p
            className="text-base leading-relaxed max-w-xl mx-auto"
            style={{
              color: "var(--text-muted)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            The easiest way to reach Davenue is through our Shopee store. You
            can also follow us on social media. We&apos;ll respond as quickly as
            possible.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* ── Trust Message ── */}
        <div
          className="text-center p-8 rounded-2xl"
          style={{
            background: "rgba(6,18,40,0.6)",
            border: "1px solid rgba(30,109,255,0.1)",
          }}
        >
          {/* Ornamental top divider — lines flanking a small diamond */}
          <div
            aria-hidden="true"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              marginBottom: "18px",
            }}
          >
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18))" }} />
            <svg width="6" height="6" viewBox="0 0 6 6" style={{ flexShrink: 0 }}>
              <polygon points="3,0 6,3 3,6 0,3" fill="rgba(255,255,255,0.35)" />
            </svg>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, rgba(255,255,255,0.18), transparent)" }} />
          </div>
          <p
            className="text-sm sm:text-base leading-relaxed"
            style={{
              color: "var(--text-muted)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Davenue only sells through{" "}
            <span style={{ color: "white", fontWeight: 600 }}>
              Shopee Indonesia
            </span>
            . All purchases are protected by Shopee&apos;s official buyer
            protection. We do not accept direct transfers or orders outside of
            Shopee.
          </p>
          {/* Ornamental bottom divider */}
          <div
            aria-hidden="true"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              marginTop: "18px",
            }}
          >
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18))" }} />
            <svg width="6" height="6" viewBox="0 0 6 6" style={{ flexShrink: 0 }}>
              <polygon points="3,0 6,3 3,6 0,3" fill="rgba(255,255,255,0.35)" />
            </svg>
            <div style={{ width: "40px", height: "1px", background: "linear-gradient(90deg, rgba(255,255,255,0.18), transparent)" }} />
          </div>
        </div>

        {/* ── Contact Cards ── */}
        <div>
          <h2
            className="font-outfit font-bold text-2xl text-white mb-8"
            style={{ letterSpacing: "-0.01em" }}
          >
            Find Us Here
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {/* Shopee */}
            <ContactCard
              index={0}
              icon={<ShopeeContactIcon />}
              platform="Shopee Indonesia"
              handle="Davenue Official Store"
              description="Browse and buy all Davenue products on Shopee. Secure payments, buyer protection, and fast shipping."
              href={SHOPEE_URL}
              ctaLabel="Visit Shopee Store"
              accentColor="rgba(255,87,34,0.25)"
            />

            {/* Instagram */}
            <ContactCard
              index={1}
              icon={<InstagramContactIcon />}
              platform="Instagram"
              handle="@davenue.official"
              description="Follow us on Instagram for product updates, behind-the-scenes, and upcoming drops. Coming soon."
              href={INSTAGRAM_URL}
              ctaLabel="Follow on Instagram"
              accentColor="rgba(225,48,108,0.2)"
            />

            {/* TikTok */}
            <ContactCard
              index={2}
              icon={<TikTokContactIcon />}
              platform="TikTok"
              handle="@davenue.official"
              description="Watch product reviews, unboxings, and exclusive content on TikTok. Coming soon."
              href={TIKTOK_URL}
              ctaLabel="Follow on TikTok"
              accentColor="rgba(0,242,234,0.15)"
            />

            {/* Email */}
            {/* EDIT: Remove or update this section if you don't want an email contact */}
            <ContactCard
              index={3}
              icon={<EmailContactIcon />}
              platform="Email"
              handle={EMAIL}
              description="For business inquiries, collaboration, or general questions. We aim to respond within 1–2 business days."
              href={`mailto:${EMAIL}`}
              ctaLabel="Send Email"
              accentColor="rgba(30,109,255,0.2)"
            />
          </div>
        </div>

        {/* ── FAQ ── */}
        <div>
          <h2
            className="font-outfit font-bold text-2xl text-white mb-8"
            style={{ letterSpacing: "-0.01em" }}
          >
            Common Questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "How do I buy a product?",
                a: "Click 'Buy on Shopee' on any product. You'll be directed to the Shopee Indonesia listing where you can place your order securely.",
              },
              {
                q: "Are preloved items safe to buy?",
                a: "Yes. Every preloved item has a full, honest condition report including any defects. You know exactly what you're buying before clicking purchase.",
              },
              {
                q: "Can I negotiate the price?",
                a: "Price negotiation is handled through Shopee's chat feature. Open the Shopee listing and use the chat button to reach us.",
              },
              {
                q: "What if I receive a different item?",
                a: "All orders are protected by Shopee's buyer protection. You can open a dispute directly through the Shopee app.",
              },
              {
                q: "Do you ship outside Indonesia?",
                a: "Currently we ship within Indonesia only, as we operate on Shopee Indonesia.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group p-5 rounded-xl cursor-pointer"
                style={{
                  background: "rgba(6,18,40,0.6)",
                  border: "1px solid rgba(30,109,255,0.08)",
                }}
              >
                <summary
                  className="flex items-center justify-between gap-4 list-none"
                  style={{ cursor: "pointer" }}
                >
                  <span className="font-outfit font-semibold text-sm text-white">
                    {item.q}
                  </span>
                  <span
                    className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs transition-transform group-open:rotate-45"
                    style={{
                      background: "rgba(30,109,255,0.15)",
                      color: "#4d8fff",
                    }}
                  >
                    +
                  </span>
                </summary>
                <p
                  className="text-sm leading-relaxed mt-4 pt-4"
                  style={{
                    color: "var(--text-muted)",
                    fontFamily: "Inter, sans-serif",
                    borderTop: "1px solid rgba(30,109,255,0.08)",
                  }}
                >
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Icon components ──

function ShopeeContactIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#ff7043" }} aria-hidden="true">
      <path d="M12 2C9.2 2 7 4.2 7 7H4L3 22h18L20 7h-3c0-2.8-2.2-5-5-5zm0 2c1.7 0 3 1.3 3 3H9c0-1.7 1.3-3 3-3zm-6 5h12l.8 11H5.2L6 9z" />
    </svg>
  );
}

function InstagramContactIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ color: "#e1306c" }} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokContactIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" style={{ color: "#00f2ea" }} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.23 8.23 0 004.82 1.54V6.78a4.85 4.85 0 01-1.05-.09z" />
    </svg>
  );
}

function EmailContactIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ color: "#4d8fff" }} aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
