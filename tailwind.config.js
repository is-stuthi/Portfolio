/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      colors: {
        bg: "#09090b",
        surface: "#0f0f12",
        "surface-2": "#16161a",
        border: "#26262c",
        accent: {
          DEFAULT: "#22d3ee",
          dim: "#0e7490",
        },
      },
      boxShadow: {
        glow: "0 0 32px -8px rgba(34, 211, 238, 0.35)",
      },
    },
  },
  plugins: [],
};
