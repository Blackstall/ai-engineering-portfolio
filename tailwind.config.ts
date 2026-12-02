import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { 950: "#08162b", 900: "#0b1d36", 800: "#12294a", 700: "#1b3a66", 100: "#e8eef7", 50: "#f3f6fb" },
        ink: "#26313d",
        charcoal: "#1f2933",
        muted: "#5f6b7a",
        line: "#e1e5eb",
        accent: "#2557b8",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "Consolas", "monospace"],
      },
      maxWidth: { page: "1120px" },
    },
  },
  plugins: [],
} satisfies Config;
