"use client";

import { motion } from "framer-motion";

// ============================================================
// DAVENUE — ContactCard Component
// Premium contact channel card for the Contact page
// ============================================================

interface ContactCardProps {
  icon: React.ReactNode;
  platform: string;
  handle: string;
  description: string;
  href: string;
  ctaLabel: string;
  accentColor?: string;
  index?: number;
}

export default function ContactCard({
  icon,
  platform,
  handle,
  description,
  href,
  ctaLabel,
  accentColor = "rgba(30,109,255,0.3)",
  index = 0,
}: ContactCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col p-8 rounded-2xl gap-6 group transition-all duration-300"
      style={{
        background: "rgba(6,18,40,0.7)",
        border: "1px solid rgba(30,109,255,0.1)",
        backdropFilter: "blur(20px)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(30,109,255,0.3)";
        (e.currentTarget as HTMLElement).style.boxShadow = `0 16px 40px ${accentColor}`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(30,109,255,0.1)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
    >
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
        style={{
          background: "linear-gradient(135deg, rgba(30,109,255,0.2), rgba(0,212,255,0.1))",
          border: "1px solid rgba(30,109,255,0.2)",
        }}
      >
        {icon}
      </div>

      {/* Info */}
      <div className="flex-1">
        <span
          className="text-xs font-outfit font-semibold tracking-[0.2em] uppercase mb-2 block"
          style={{ color: "var(--accent-cyan-dim)" }}
        >
          {platform}
        </span>
        <h3 className="text-lg font-outfit font-bold text-white mb-2">{handle}</h3>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}
        >
          {description}
        </p>
      </div>

      {/* CTA */}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-outline text-xs py-2.5 px-5 w-full justify-center"
        aria-label={ctaLabel}
        id={`contact-${platform.toLowerCase().replace(/\s/g, "-")}`}
      >
        {ctaLabel}
      </a>
    </motion.div>
  );
}
