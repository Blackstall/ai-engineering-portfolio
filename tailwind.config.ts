import type { Config } from "tailwindcss";

// Institutional Graphite. See DESIGN.md and design/tokens.css.
// Legacy names (navy-*, charcoal, muted, line, accent) are remapped so the case studies adopt the new
// identity without content edits.
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111820",
        graphite: "#252B33",
        oxford: { DEFAULT: "#254A78", 700: "#1D3B60", 100: "#E3EAF3", 50: "#F1F4F9" },
        paper: "#F5F4EF",
        silver: { DEFAULT: "#D5D9DE", 2: "#E6E8EB" },
        slate2: "#5B636D",
        mist: "#EBECEE",
        navy: { 950: "#0B1016", 900: "#111820", 800: "#1D3B60", 700: "#254A78", 100: "#E3EAF3", 50: "#F5F4EF" },
        charcoal: "#111820",
        muted: "#5B636D",
        line: "#D5D9DE",
        accent: "#254A78",
      },
      fontFamily: {
        display: ["var(--font-display)", "Inter", "Segoe UI", "sans-serif"],
        sans: ["var(--font-sans)", "Segoe UI", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Consolas", "monospace"],
      },
      borderRadius: { DEFAULT: "2px", md: "3px", lg: "4px", xl: "4px" },
      maxWidth: { page: "1200px" },
    },
  },
  plugins: [],
} satisfies Config;
