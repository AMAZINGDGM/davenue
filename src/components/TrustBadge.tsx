"use client";

import { motion } from "framer-motion";

// ============================================================
// DAVENUE — TrustBadge Component
// Refined for premium luxury presentation
// ============================================================

interface TrustBadgeProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index?: number;
}

export default function TrustBadge({ icon, title, description, index = 0 }: TrustBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col gap-5 p-7 rounded-2xl overflow-hidden"
      style={{
        background: "rgba(6,14,32,0.6)",
        border: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(20px)",
        transition: "border-color 0.3s ease, background 0.3s ease",
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.13)";
        el.style.background = "rgba(8,18,40,0.85)";
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLElement;
        el.style.borderColor = "rgba(255,255,255,0.07)";
        el.style.background = "rgba(6,14,32,0.6)";
      }}
    >
      {/* Subtle hover light — top-left radial glow */}
      <div
        className="absolute top-0 left-0 w-32 h-32 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "radial-gradient(ellipse at 0% 0%, rgba(180,210,255,0.07) 0%, transparent 70%)",
          transform: "translate(-25%, -25%)",
        }}
      />

      {/* Icon container — minimal, no gradient */}
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-105"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.09)",
        }}
      >
        {icon}
      </div>

      {/* Text */}
      <div>
        <h3
          className="font-outfit font-semibold text-[15px] text-white mb-2 leading-snug"
          style={{ letterSpacing: "-0.01em" }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif", lineHeight: 1.7 }}
        >
          {description}
        </p>
      </div>
    </motion.div>
  );
}
