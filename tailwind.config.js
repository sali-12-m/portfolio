/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
    "./data/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-roboto)", "Roboto", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-roboto-mono)", "Roboto Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        brand: {
          DEFAULT: "#2d3562",
          hover: "#232a4f",
          soft: "#eceef7",
        },
        editorial: {
          indigo: "#2d3562",
          "indigo-hover": "#36407a",
          "indigo-tint": "#1e2447",
          ocean: "#0d395c",
          "ocean-tint": "#0e2942",
          plum: "#572153",
          "plum-tint": "#351433",
          canvas: "#050811",
          panel: "#0c1222",
          subtle: "#111930",
          line: "#1d2742",
          "line-strong": "#2c3a5e",
          paper: "#f4f6fb",
          "paper-line": "#d5dceb",
        },
      },
    },
  },
  plugins: [],
};
