import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        carbon: "#0b0b0d",
        champagne: "#d8b56d",
        aureate: "#f5d58a",
        platinum: "#f7f4ef",
        steel: "#9ea4ad",
        ruby: "#8f1d36"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 42px rgba(216,181,109,.24)",
        premium: "0 24px 90px rgba(0,0,0,.42)"
      },
      backgroundImage: {
        "gold-line": "linear-gradient(90deg, transparent, rgba(216,181,109,.65), transparent)",
        "radial-stage": "radial-gradient(circle at 50% 0%, rgba(216,181,109,.20), transparent 42%)"
      }
    }
  },
  plugins: []
};

export default config;
