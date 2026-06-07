import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#fbfaf7",
        milk: "#f5efe7",
        linen: "#eee2d3",
        taupe: "#b99f84",
        cocoa: "#6f5d4c",
        ink: "#231f1c",
        rose: "#d8a7a7"
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(83, 62, 45, 0.10)",
        lift: "0 12px 34px rgba(93, 71, 54, 0.14)"
      },
      animation: {
        "fade-up": "fadeUp 700ms ease both"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
