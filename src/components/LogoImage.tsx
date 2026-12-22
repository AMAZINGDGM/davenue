"use client";

// ============================================================
// DAVENUE — LogoImage Component
//
// SETUP: Place your logo at public/davenue-logo.png
// Recommended: PNG with transparent background, min 400×100px
//
// LOGO INTEGRATION NOTES:
// - mix-blend-mode: screen: if PNG has a white/light background,
//   screen mode makes it transparent on any dark site background.
//   For transparent PNGs, this has no unwanted side effects.
// - Height-only constraint: aspect ratio always preserved, no crop.
// - filter: drop-shadow follows PNG alpha — not a box outline.
// - Fallback: premium luxury wordmark (Outfit 300, wide tracking).
// ============================================================

interface LogoImageProps {
  height?: number;
  width?: number;
  className?: string;
  glow?: boolean;
}

export default function LogoImage({
  height = 44,
  width = 220,
  className = "",
  glow = false,
}: LogoImageProps) {
  // Glow follows the PNG alpha channel shape, not a rectangular box
  const glowFilter = glow
    ? "drop-shadow(0 0 16px rgba(80,130,240,0.22)) drop-shadow(0 0 3px rgba(255,255,255,0.05))"
    : "none";

  return (
    <span
      className={`inline-flex items-center flex-shrink-0 ${className}`}
      style={{ overflow: "visible" }}
    >
      {/* ── Real PNG logo ──
          mix-blend-mode: screen removes any white/light background
          when displayed on dark backgrounds. Perfect for non-transparent
          logos — the dark site background "erases" the white areas.
          Transparent PNGs are unaffected.
      */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/davenue-logo.png"
        alt="Davenue"
        style={{
          height: `${height}px`,
          width: "auto",
          maxWidth: `${width}px`,
          display: "block",
          flexShrink: 0,
          filter: glowFilter,
          mixBlendMode: "screen",
          transition: "filter 0.35s ease, opacity 0.35s ease",
          objectFit: "contain",
          opacity: 0.96,
        }}
        onError={(e) => {
          const img = e.currentTarget;
          img.style.display = "none";
          const fallback = img.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = "flex";
        }}
      />

      {/* ── Premium luxury wordmark fallback ──
          Shown only when davenue-logo.png is missing or fails to load.
          Design: Outfit 300 weight · 0.28em tracking · thin accent lines.
          Feels like a high-fashion fragrance brand identity.
      */}
      <span
        aria-label="Davenue"
        style={{
          display: "none",            // switched to "flex" by onError above
          flexDirection: "column",
          alignItems: "center",
          gap: `${Math.round(height * 0.09)}px`,
        }}
      >
        {/* Top accent line — full width, fades in from center */}
        <span
          aria-hidden="true"
          style={{
            display: "block",
            height: "1px",
            width: "100%",
            background: glow
              ? "linear-gradient(90deg, transparent, rgba(190,215,255,0.3), transparent)"
              : "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)",
          }}
        />

        {/* Wordmark — light weight, spaced out, luxury brand feel */}
        <span
          style={{
            display: "block",
            fontFamily: "'Outfit', sans-serif",
            fontWeight: 300,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "rgba(238, 244, 252, 1)",
            fontSize: `${Math.round(height * 0.42)}px`,
            lineHeight: 1,
            whiteSpace: "nowrap",
            paddingRight: "0.28em", // compensate last-char tracking gap
            filter: glow
              ? "drop-shadow(0 0 12px rgba(100,160,255,0.24))"
              : "none",
            transition: "filter 0.3s ease",
          }}
        >
          DAVENUE
        </span>

        {/* Bottom accent line — narrower, creates visual hierarchy */}
        <span
          aria-hidden="true"
          style={{
            display: "block",
            height: "1px",
            width: "50%",
            background: glow
              ? "linear-gradient(90deg, transparent, rgba(190,215,255,0.2), transparent)"
              : "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
          }}
        />
      </span>
    </span>
  );
}
