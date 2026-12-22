"use client";

import { motion } from "framer-motion";

// ============================================================
// DAVENUE — SectionTitle Component
// Reusable section heading with optional subtitle and accent line
// ============================================================

interface SectionTitleProps {
  eyebrow?: string; // Small label above the title
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  accentWord?: string; // Word to highlight in gradient blue
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "center",
  accentWord,
}: SectionTitleProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  // Highlight an optional accent word inside the title
  const renderTitle = () => {
    if (!accentWord) return title;
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="gradient-text-cyan">{accentWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col gap-3 mb-12 ${alignClass}`}
    >
      {eyebrow && (
        <span
          className="text-xs font-outfit font-semibold tracking-[0.25em] uppercase"
          style={{ color: "var(--accent-cyan)" }}
        >
          {eyebrow}
        </span>
      )}

      <h2
        className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight"
        style={{ letterSpacing: "-0.01em" }}
      >
        {renderTitle()}
      </h2>

      {/* Accent line */}
      {align === "center" && (
        <div className="flex items-center gap-2 mt-1">
          <div className="w-8 h-px bg-[rgba(30,109,255,0.4)]" />
          <div className="w-16 h-[2px] rounded-full bg-gradient-to-r from-[#1e6dff] to-[#00d4ff]" />
          <div className="w-8 h-px bg-[rgba(30,109,255,0.4)]" />
        </div>
      )}

      {align === "left" && (
        <div className="w-16 h-[2px] rounded-full bg-gradient-to-r from-[#1e6dff] to-[#00d4ff] mt-1" />
      )}

      {subtitle && (
        <p
          className="text-base sm:text-lg max-w-2xl leading-relaxed mt-2"
          style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
