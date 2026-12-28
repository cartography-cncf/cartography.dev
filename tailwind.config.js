/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // These follow the theme. Their values are in src/app/globals.css.
        paper: "rgb(var(--paper) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        sea: { DEFAULT: "rgb(var(--sea) / <alpha-value>)", deep: "rgb(var(--sea-deep) / <alpha-value>)", pale: "rgb(var(--sea-pale) / <alpha-value>)" },
        land: { DEFAULT: "rgb(var(--land) / <alpha-value>)", deep: "rgb(var(--land-deep) / <alpha-value>)" },
        ink: { DEFAULT: "rgb(var(--ink) / <alpha-value>)", soft: "rgb(var(--ink-soft) / <alpha-value>)" },
        outline: "rgb(var(--outline) / <alpha-value>)",
        rule: "rgb(var(--rule) / <alpha-value>)",
        panel: { DEFAULT: "rgb(var(--panel) / <alpha-value>)", deep: "rgb(var(--panel-deep) / <alpha-value>)" },
        footer: "rgb(var(--footer) / <alpha-value>)",
        accent: { DEFAULT: "rgb(var(--accent) / <alpha-value>)", deep: "rgb(var(--accent-deep) / <alpha-value>)" },
        // Logo colors, the same in both themes.
        navy: "#14294F",
        ocean: "#207495",
        coral: "#DF3B26",
        tangerine: "#F2743A",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        sea: ["var(--font-sea)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { page: "1240px" },
    },
  },
  plugins: [],
};
