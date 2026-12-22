"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import LogoImage from "@/components/LogoImage";

// ============================================================
// DAVENUE — Navbar
// Logo: public/davenue-logo.png  ← place your logo file here
// ============================================================

const SHOPEE_URL = "https://id.shp.ee/zPWKvcQz";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#020610]/96 backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)] shadow-[0_2px_20px_rgba(0,0,0,0.5)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">

            {/* ── Logo ── */}
            <Link
              href="/"
              aria-label="Davenue home"
              className="flex-shrink-0 flex items-center group"
              style={{ textDecoration: "none" }}
            >
              <LogoImage height={40} width={200} />
            </Link>

            {/* ── Desktop Nav — moving light hover effect ── */}
            <LayoutGroup>
              <nav
                className="hidden lg:flex items-center gap-1"
                aria-label="Main navigation"
                onMouseLeave={() => setHoveredLink(null)}
              >
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  const isHovered = hoveredLink === link.href;
                  return (
                    <div
                      key={link.href}
                      style={{ position: "relative" }}
                      onMouseEnter={() => setHoveredLink(link.href)}
                    >
                      {/* Moving light pill — follows cursor between nav items */}
                      {isHovered && (
                        <motion.div
                          layoutId="nav-hover-glow"
                          style={{
                            position: "absolute",
                            inset: "-6px -14px",
                            borderRadius: "10px",
                            background:
                              "radial-gradient(ellipse at 50% 120%, rgba(180,210,255,0.1) 0%, rgba(255,255,255,0.03) 50%, transparent 70%)",
                            borderBottom: "1px solid rgba(255,255,255,0.05)",
                            pointerEvents: "none",
                          }}
                          transition={{
                            type: "spring",
                            bounce: 0.12,
                            duration: 0.38,
                          }}
                        />
                      )}
                      <Link
                        href={link.href}
                        className={`relative z-10 block px-3 py-2 text-sm font-inter tracking-wide transition-colors duration-200 ${
                          isActive
                            ? "text-white font-medium"
                            : "text-[#7a8a9e] hover:text-[#c8d8ec] font-normal"
                        }`}
                        style={{ textDecoration: "none" }}
                      >
                        {link.label}
                        {/* Active underline — glowing gradient line */}
                        {isActive && (
                          <motion.div
                            layoutId="nav-active-line"
                            style={{
                              position: "absolute",
                              bottom: "2px",
                              left: "12px",
                              right: "12px",
                              height: "1px",
                              background:
                                "linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)",
                              borderRadius: "1px",
                            }}
                            transition={{
                              type: "spring",
                              bounce: 0.15,
                              duration: 0.4,
                            }}
                          />
                        )}
                      </Link>
                    </div>
                  );
                })}
              </nav>
            </LayoutGroup>

            {/* ── Desktop CTA ── */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={SHOPEE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs font-semibold font-inter px-4 py-2 rounded-lg transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  background: "#EE4D2D",
                  color: "white",
                }}
                aria-label="Visit Davenue on Shopee Indonesia"
                id="navbar-shopee-cta"
              >
                <CartIcon size={14} />
                Visit Shopee
              </a>
            </div>

            {/* ── Mobile Hamburger ── */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              <motion.span
                animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-0.5 bg-white rounded-full"
              />
              <motion.span
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-5 h-0.5 bg-white rounded-full"
              />
              <motion.span
                animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-5 h-0.5 bg-white rounded-full"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 lg:hidden flex flex-col"
              style={{
                background: "#040810",
                borderLeft: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center justify-between p-5 border-b border-[rgba(255,255,255,0.06)]">
                <LogoImage height={30} width={150} />
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-[#7a8a9e] hover:text-white transition-colors"
                  aria-label="Close menu"
                >
                  <CloseIcon />
                </button>
              </div>

              <nav className="flex flex-col gap-1 p-4 flex-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        pathname === link.href
                          ? "bg-white/8 text-white"
                          : "text-[#7a8a9e] hover:text-white hover:bg-white/4"
                      }`}
                      style={{ fontFamily: "Inter, sans-serif" }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="p-5 border-t border-[rgba(255,255,255,0.06)]">
                <a
                  href={SHOPEE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl text-sm font-semibold font-inter transition-all hover:opacity-90"
                  style={{ background: "#EE4D2D", color: "white" }}
                  aria-label="Visit Davenue on Shopee"
                >
                  <CartIcon size={15} />
                  Visit Shopee Store
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function CartIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 6L6 18M6 6l12 12" />
    </svg>
  );
}
