import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        sand: { 50: "#fffaf1", 100: "#f8ecd9", 200: "#ecd5b5", 300: "#d7b98f" },
        champagne: "#d9b46f",
        champagneLight: "#f3dfb4",
        roseNeon: "#ff5fa2",
        coralSun: "#ff8a6b",
        apricot: "#f4d7c7",
        palm: "#38584b",
        ink: "#332820",
      },
      borderRadius: {
        premium: "2rem",
        luxe: "2.75rem",
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 95, 162, 0.16)",
        premium: "0 24px 80px rgba(112, 75, 45, 0.14)",
        soft: "0 18px 45px rgba(112, 75, 45, 0.10)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
