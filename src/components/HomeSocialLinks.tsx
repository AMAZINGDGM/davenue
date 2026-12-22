"use client";

// ============================================================
// DAVENUE — HomeSocialLinks (Client Component)
// Extracted to allow hover event handlers in Server-rendered Home page
// EDIT: Replace hrefs with your real social media URLs when ready
// ============================================================

// EDIT: Replace with your real Instagram URL
const INSTAGRAM_URL = "https://instagram.com/davenue.official";
// EDIT: Replace with your real TikTok URL
const TIKTOK_URL = "https://tiktok.com/@davenue.official";

export default function HomeSocialLinks() {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      {/* Instagram */}
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 px-8 py-4 rounded-xl transition-all duration-300 group"
        style={{
          background: "rgba(6,18,40,0.7)",
          border: "1px solid rgba(30,109,255,0.15)",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "rgba(225,48,108,0.5)";
          el.style.background = "rgba(225,48,108,0.08)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "rgba(30,109,255,0.15)";
          el.style.background = "rgba(6,18,40,0.7)";
        }}
        id="homepage-instagram-link"
        aria-label="Follow Davenue on Instagram"
      >
        <InstagramIcon />
        <div className="text-left">
          <p className="text-xs font-outfit font-bold text-white">Instagram</p>
          <p
            className="text-[10px]"
            style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}
          >
            @davenue.official
          </p>
        </div>
        <span
          className="text-[10px] font-outfit font-bold px-2 py-0.5 rounded-full ml-2"
          style={{
            background: "rgba(225,48,108,0.15)",
            border: "1px solid rgba(225,48,108,0.3)",
            color: "#e1306c",
          }}
        >
          Coming Soon
        </span>
      </a>

      {/* TikTok */}
      <a
        href={TIKTOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 px-8 py-4 rounded-xl transition-all duration-300"
        style={{
          background: "rgba(6,18,40,0.7)",
          border: "1px solid rgba(30,109,255,0.15)",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "rgba(0,242,234,0.4)";
          el.style.background = "rgba(0,242,234,0.05)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget as HTMLElement;
          el.style.borderColor = "rgba(30,109,255,0.15)";
          el.style.background = "rgba(6,18,40,0.7)";
        }}
        id="homepage-tiktok-link"
        aria-label="Follow Davenue on TikTok"
      >
        <TikTokIcon />
        <div className="text-left">
          <p className="text-xs font-outfit font-bold text-white">TikTok</p>
          <p
            className="text-[10px]"
            style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}
          >
            @davenue.official
          </p>
        </div>
        <span
          className="text-[10px] font-outfit font-bold px-2 py-0.5 rounded-full ml-2"
          style={{
            background: "rgba(0,242,234,0.08)",
            border: "1px solid rgba(0,242,234,0.2)",
            color: "#00f2ea",
          }}
        >
          Coming Soon
        </span>
      </a>
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{ color: "white" }} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ color: "white" }} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.23 8.23 0 004.82 1.54V6.78a4.85 4.85 0 01-1.05-.09z" />
    </svg>
  );
}
