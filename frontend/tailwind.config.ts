import type { Config } from "tailwindcss";

const palette = (name: string) => ({
  50: `var(--color-${name}-50)`,
  100: `var(--color-${name}-100)`,
  200: `var(--color-${name}-200)`,
  300: `var(--color-${name}-300)`,
  400: `var(--color-${name}-400)`,
  500: `var(--color-${name}-500)`,
  600: `var(--color-${name}-600)`,
  700: `var(--color-${name}-700)`,
  800: `var(--color-${name}-800)`,
  900: `var(--color-${name}-900)`,
  950: `var(--color-${name}-950)`,
});

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: {
          DEFAULT: "var(--surface)",
          muted: "var(--surface-muted)",
          light: "#fffaf9",
          card: "#ffffff",
          dark: "#160d0b",
          darkCard: "#211310",
        },
        brand: palette("vibrant-coral"),
        coral: palette("vibrant-coral"),
        emerald: palette("emerald"),
        sky: palette("fresh-sky"),
        gold: palette("sunflower-gold"),
        tangerine: palette("tangerine-dream"),
        accent: {
          coral: "var(--color-vibrant-coral-500)",
          emerald: "var(--color-emerald-500)",
          sky: "var(--color-fresh-sky-500)",
          gold: "var(--color-sunflower-gold-500)",
          tangerine: "var(--color-tangerine-dream-500)",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "'Segoe UI'",
          "Roboto",
          "sans-serif",
        ],
        mono: ["JetBrains Mono", "Fira Code", "Consolas", "monospace"],
      },
      boxShadow: {
        card: "0 2px 12px rgba(91, 28, 14, 0.04)",
        "card-hover": "0 10px 28px rgba(139, 28, 14, 0.10)",
        "glow-sm": "0 0 20px rgba(232, 47, 23, 0.18)",
        "glow-lg": "0 0 40px rgba(232, 47, 23, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
