/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#0A0A0A",
          elevated: "#111111",
          soft: "#161616",
        },
        foreground: {
          DEFAULT: "#FFFFFF",
          muted: "#A1A1AA",
          subtle: "#71717A",
        },
        accent: {
          DEFAULT: "#B6FF5C",
          soft: "rgba(182, 255, 92, 0.12)",
          muted: "rgba(182, 255, 92, 0.35)",
          dim: "#8FCC3E",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          strong: "rgba(255, 255, 255, 0.14)",
          accent: "rgba(182, 255, 92, 0.35)",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        arabic: ["var(--font-cairo)", "var(--font-geist-sans)", "Tahoma", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },

      boxShadow: {
        glow: "0 0 40px rgba(182, 255, 92, 0.15)",
        "glow-sm": "0 0 20px rgba(182, 255, 92, 0.1)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        "radial-green":
          "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(182,255,92,0.12), transparent 70%)",
        "radial-soft":
          "radial-gradient(ellipse 50% 50% at 80% 20%, rgba(182,255,92,0.06), transparent 60%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 7s ease-in-out 1s infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
