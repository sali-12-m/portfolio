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
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        brand: {
          DEFAULT: "#2D3562",
          hover: "#232A4F",
          soft: "#ECEEF7",
        },
        jewel: {
          indigo: "#2D3562",
          "indigo-hover": "#36407A",
          "indigo-light": "#A5B4FC",
          ocean: "#0D395C",
          "ocean-hover": "#124C7A",
          "ocean-light": "#7CC4FA",
          plum: "#572153",
          "plum-hover": "#6E2A69",
          "plum-light": "#E0A3D8",
        },
      },
    },
  },
  plugins: [],
};
