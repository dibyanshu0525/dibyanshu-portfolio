import type { Config } from "tailwindcss";

const palette = (name: string) => ({
  50: `rgb(var(--color-${name}-50-rgb) / <alpha-value>)`,
  100: `rgb(var(--color-${name}-100-rgb) / <alpha-value>)`,
  200: `rgb(var(--color-${name}-200-rgb) / <alpha-value>)`,
  300: `rgb(var(--color-${name}-300-rgb) / <alpha-value>)`,
  400: `rgb(var(--color-${name}-400-rgb) / <alpha-value>)`,
  500: `rgb(var(--color-${name}-500-rgb) / <alpha-value>)`,
  600: `rgb(var(--color-${name}-600-rgb) / <alpha-value>)`,
  700: `rgb(var(--color-${name}-700-rgb) / <alpha-value>)`,
  800: `rgb(var(--color-${name}-800-rgb) / <alpha-value>)`,
  900: `rgb(var(--color-${name}-900-rgb) / <alpha-value>)`,
  950: `rgb(var(--color-${name}-950-rgb) / <alpha-value>)`,
});

const coffee = palette("coffee-bean");
const ebony = palette("ebony");
const teal = palette("muted-teal");
const tan = palette("tan");
const smoke = palette("white-smoke");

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
          light: "var(--color-tan-50)",
          card: "#ffffff",
          dark: "var(--color-ebony-950)",
          darkCard: "var(--color-ebony-900)",
        },
        brand: coffee,
        coffee,
        "coffee-bean": coffee,
        ebony,
        teal,
        "muted-teal": teal,
        tan,
        smoke,
        "white-smoke": smoke,

        /* Semantic aliases keep existing components on the new palette. */
        slate: ebony,
        gray: smoke,
        emerald: teal,
        amber: tan,
        gold: tan,
        sky: smoke,
        tangerine: tan,
        coral: coffee,
        violet: coffee,
        indigo: coffee,

        accent: {
          primary: "var(--color-coffee-bean-500)",
          positive: "var(--color-muted-teal-500)",
          warm: "var(--color-tan-500)",
          neutral: "var(--color-white-smoke-500)",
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
        card: "0 2px 12px rgba(28, 27, 23, 0.05)",
        "card-hover": "0 10px 28px rgba(94, 24, 8, 0.12)",
        "glow-sm": "0 0 20px rgba(235, 60, 20, 0.18)",
        "glow-lg": "0 0 40px rgba(235, 60, 20, 0.28)",
      },
    },
  },
  plugins: [],
};

export default config;
