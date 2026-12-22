/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ["var(--font-outfit)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      colors: {
        navy: {
          950: "#020610",
          900: "#040810",
          850: "#050c18",
          800: "#060d1a",
          750: "#071020",
          700: "#0a1628",
        },
        accent: {
          blue: "#1e6dff",
          "blue-light": "#4d8fff",
          cyan: "#00d4ff",
          "cyan-dim": "#00aad4",
          silver: "#b0c4d8",
          "silver-dim": "#8a9ab8",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "hero-gradient":
          "radial-gradient(ellipse 120% 80% at 50% -10%, rgba(30,109,255,0.25) 0%, transparent 70%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(6,18,40,0.8) 0%, rgba(4,8,16,0.9) 100%)",
        "glow-gradient":
          "radial-gradient(ellipse at center, rgba(30,109,255,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        "glow-blue": "0 0 30px rgba(30,109,255,0.3), 0 0 60px rgba(30,109,255,0.1)",
        "glow-cyan": "0 0 20px rgba(0,212,255,0.3), 0 0 40px rgba(0,212,255,0.1)",
        "card-glow": "0 8px 32px rgba(30,109,255,0.15), 0 0 0 1px rgba(30,109,255,0.1)",
        "card-hover": "0 16px 48px rgba(30,109,255,0.25), 0 0 0 1px rgba(30,109,255,0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
        "glow-pulse": "glowPulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.8" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
