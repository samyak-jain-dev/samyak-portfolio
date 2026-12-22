import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#110720",
        "obsidian-card": "#1a0b2e",
        "violet-glow": "#763cac",
        "violet-accent": "#c07eff",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "var(--font-poppins)", "sans-serif"],
      },
      boxShadow: {
        "violet-card": "0 20px 50px -15px rgba(89, 22, 139, 0.7)",
        "violet-orb": "0 0 80px 10px rgba(127, 34, 254, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
