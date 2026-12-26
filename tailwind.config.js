/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Sampled from the Cartography logo; "sea" and "paper" are the map's own grounds.
        paper: "#FFFEFD",
        sea: { DEFAULT: "#DCEEF2", deep: "#BBDCE5", pale: "#EFF7F9" },
        land: { DEFAULT: "#FCEBCB", deep: "#FAE2B6" },
        navy: { DEFAULT: "#14294F", deep: "#0E1D3A", soft: "#4B5B7A" },
        ocean: { DEFAULT: "#207495", deep: "#175A75" },
        coral: { DEFAULT: "#DF3B26", deep: "#B92C1A" },
        tangerine: "#F2743A",
        rule: "#DDE3EA",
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
