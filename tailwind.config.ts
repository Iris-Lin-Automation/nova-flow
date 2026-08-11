import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: {
          50: "#f5f2ff",
          100: "#ebe4ff",
          200: "#d4c4ff",
          300: "#b39aff",
          400: "#9168ff",
          500: "#7a3dff",
          600: "#6b28f0",
          700: "#5a1fd0",
          800: "#4a1ba8",
          900: "#1a1028",
          950: "#0b0714",
        },
        ink: {
          50: "#f7f5ff",
          100: "#ece8f8",
          200: "#d5cfe8",
          300: "#b3a8d0",
          400: "#8f82b3",
          500: "#73689a",
          600: "#5c5280",
          700: "#4a4268",
          800: "#2a223d",
          900: "#171225",
          950: "#0b0714",
        },
        accent: {
          DEFAULT: "#a78bfa",
          soft: "rgba(167, 139, 250, 0.14)",
          dark: "#8b5cf6",
          glow: "#c4b5fd",
        },
      },
      fontFamily: {
        sans: [
          "Segoe UI",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
        display: [
          "Segoe UI",
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "sans-serif",
        ],
      },
      boxShadow: {
        panel: "0 0 0 1px rgba(167,139,250,0.12), 0 18px 50px rgba(0,0,0,0.35)",
        lift: "0 24px 60px rgba(88,28,180,0.28)",
        glow: "0 0 40px rgba(167,139,250,0.25)",
      },
      backgroundImage: {
        hero: "radial-gradient(1000px 520px at 78% -8%, rgba(139,92,246,0.28), transparent 55%), radial-gradient(700px 380px at 8% 18%, rgba(91,33,182,0.22), transparent 50%), linear-gradient(180deg, #0b0714 0%, #12091f 48%, #0b0714 100%)",
        aurora:
          "conic-gradient(from 180deg at 50% 50%, rgba(139,92,246,0.18), transparent 35%, rgba(192,132,252,0.12), transparent 70%, rgba(124,58,237,0.16))",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.85)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        flow: {
          "0%": { transform: "translateX(-20%)", opacity: "0.2" },
          "50%": { opacity: "0.8" },
          "100%": { transform: "translateX(120%)", opacity: "0.2" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
        floaty: "floaty 5s ease-in-out infinite",
        shimmer: "shimmer 3.5s linear infinite",
        flow: "flow 3.2s ease-in-out infinite",
        rise: "rise 0.7s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
