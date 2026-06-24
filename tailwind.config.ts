import type { Config } from "tailwindcss";

/* Design tokens Educa Conseil — voir docs/02-design-system.md */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy:   { DEFAULT: "#183058", 700: "#1E3A66", 600: "#274a80" },
        teal:   { DEFAULT: "#0E9F8E", 600: "#0C8A7B", 50: "#E6F6F3" },
        gold:   { DEFAULT: "#E2A33B", 50: "#FDF4E3" },
        red:    { DEFAULT: "#E83030", 600: "#C81F1F", 50: "#FCE9E9" },
        ink:    "#15233A",
        slate:  "#4A5A70",
        muted:  "#7C8AA0",
        line:   "#E4E9F0",
        surface:"#F6F8FB",
        success:{ DEFAULT: "#2B9C6E", 50: "#E6F5EE" },
        danger: { DEFAULT: "#D4574E", 50: "#FBEBE9" },
        warn:   { DEFAULT: "#E0A042", 50: "#FCF3E3" },
        info:   { DEFAULT: "#3B82C4", 50: "#E9F1FA" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Plus Jakarta Sans", "sans-serif"],
        sans: ["var(--font-body)", "Inter", "sans-serif"],
      },
      borderRadius: { xl: "18px", "2xl": "26px" },
      boxShadow: {
        sm: "0 1px 2px rgba(16,42,67,.06),0 1px 3px rgba(16,42,67,.05)",
        DEFAULT: "0 4px 14px rgba(16,42,67,.08)",
        lg: "0 18px 48px rgba(16,42,67,.14)",
      },
    },
  },
  plugins: [],
};
export default config;
