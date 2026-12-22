"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import LogoImage from "@/components/LogoImage";

// ============================================================
// DAVENUE — Hero Component
// SHOPEE_URL: https://id.shp.ee/zPWKvcQz
// ============================================================

const SHOPEE_URL = "https://id.shp.ee/zPWKvcQz";

// Marquee items — the scrolling ticker under the headline
const MARQUEE_ITEMS = [
  "Fragrance",
  "Preloved Finds",
  "Tech Accessories",
  "Style Essentials",
  "Clear Condition Notes",
  "Honest Listings",
  "Shopee Checkout",
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#020610" }}
      aria-label="Davenue hero banner"
    >
      {/* ── Background atmosphere ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Primary glow — top center */}
        <div
          className="absolute"
          style={{
            top: "-8%",
            left: "50%",
            transform: "translateX(-50%)",
            width: "75vw",
            height: "60vw",
            maxWidth: "860px",
            maxHeight: "600px",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(18,70,190,0.12) 0%, rgba(8,24,70,0.05) 55%, transparent 75%)",
            filter: "blur(48px)",
          }}
        />
        {/* Side glow — bottom left */}
        <div
          className="absolute"
          style={{
            bottom: "0%",
            left: "-10%",
            width: "40vw",
            height: "40vw",
            maxWidth: "480px",
            maxHeight: "480px",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(0,50,150,0.06) 0%, transparent 70%)",
            filter: "blur(64px)",
          }}
        />
        {/* Ultra-subtle dot grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.022) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />
        {/* Thin horizontal shimmer */}
        <div
          className="absolute left-0 right-0"
          style={{
            top: "40%",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, rgba(30,80,180,0.07) 35%, rgba(50,110,230,0.1) 50%, rgba(30,80,180,0.07) 65%, transparent)",
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 text-center">

        {/* ── Hero Logo ── */}
        {/*
          The logo uses height-only sizing so aspect ratio is always preserved.
          glow={true} makes the drop-shadow follow the PNG alpha shape — not a box.
          No wrapper div: no box silhouette.
        */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center mb-10"
          style={{ paddingTop: "8px" }}
        >
          <LogoImage height={68} width={300} glow={true} />
        </motion.div>

        {/* Eyebrow divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.28 }}
          className="flex items-center justify-center gap-5 mb-8"
        >
          <div
            className="h-px flex-1 max-w-[72px]"
            style={{ background: "rgba(255,255,255,0.07)" }}
          />
          <span
            className="text-[10px] font-inter tracking-[0.28em] uppercase"
            style={{ color: "#2d3e52" }}
          >
            Premium Curated Lifestyle Store
          </span>
          <div
            className="h-px flex-1 max-w-[72px]"
            style={{ background: "rgba(255,255,255,0.07)" }}
          />
        </motion.div>

        {/* ── Headline ── */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="font-outfit font-bold leading-none mb-8"
          style={{
            fontSize: "clamp(2.4rem, 8vw, 5.5rem)",
            letterSpacing: "-0.02em",
            color: "white",
          }}
        >
          Your Avenue to
          <br />
          <span
            style={{
              background:
                "linear-gradient(135deg, #e8edf5 0%, #b0c4d8 50%, #7a9ec8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Everyday Luxury
          </span>
        </motion.h1>

        {/* ── Marquee ticker ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mb-10 overflow-hidden"
          aria-label="Product categories and features"
          style={{
            // Fade edges so the text appears to float in
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          {/* Track is doubled for seamless infinite loop */}
          <div className="flex davenue-marquee-track" style={{ width: "max-content" }}>
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2.5 px-7 flex-shrink-0"
                style={{
                  color: "#3a5068",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.78rem",
                  letterSpacing: "0.04em",
                  whiteSpace: "nowrap",
                }}
              >
                {/* Bubble dot separator */}
                <span
                  aria-hidden="true"
                  style={{
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    background: "#1e3a52",
                    display: "inline-block",
                    flexShrink: 0,
                  }}
                />
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* ── CTA Buttons ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.62 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-14"
        >
          {/* ── Explore Collection — dark navy luxury button ── */}
          <Link
            href="/products"
            id="hero-explore-collection"
            aria-label="Explore Davenue products"
            className="btn-navy"
            style={{
              /* Explicit inline styles as extra guarantee — cannot be white */
              background: "linear-gradient(135deg, rgb(6, 18, 52) 0%, rgb(8, 26, 74) 100%)",
              color: "#a8c2e0",
              border: "1px solid rgba(80, 140, 240, 0.28)",
            }}
          >
            Explore Collection
            <ArrowIcon />
          </Link>

          {/* Shopee — brand orange */}
          <a
            href={SHOPEE_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-visit-shopee"
            aria-label="Visit Davenue store on Shopee Indonesia"
            className="inline-flex items-center gap-2 font-inter font-semibold text-sm px-7 py-3.5 rounded-xl transition-all duration-200 hover:opacity-90 active:scale-[0.98]"
            style={{ background: "#EE4D2D", color: "white" }}
          >
            <CartIcon />
            Visit Shopee Store
          </a>
        </motion.div>

        {/* ── Stats row ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.82 }}
          className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap"
        >
          {[
            { value: "5+", label: "Categories" },
            { value: "100%", label: "Honest listings" },
            { value: "IDR", label: "Rupiah pricing" },
            { value: "Shopee", label: "Buyer protection", orange: true },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span
                className="text-base sm:text-lg font-outfit font-semibold"
                style={{ color: stat.orange ? "#EE4D2D" : "white" }}
              >
                {stat.value}
              </span>
              <span
                className="text-[10px] font-inter tracking-wide"
                style={{ color: "#263545" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "32px",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.14), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg
      width="14" height="14" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg
      width="15" height="15" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}
