/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        primary: "#2F6B4F",
        "primary-dark": "#23533c",
        cream: "#F6F5F0",
        "ink": "#18221c",
        slate: {
          50: "#F6F5F0",
          100: "#ecece3",
          200: "#dedfd4",
          300: "#c4cbc1",
          400: "#94a498",
          500: "#5f7064",
          600: "#4c5d52",
          700: "#37493e",
          800: "#24332a",
          900: "#18231d",
          950: "#101814",
        },
        sky: {
          50: "#F6F5F0",
          100: "#e3eee6",
          200: "#c5decb",
          300: "#9cc6ab",
          400: "#72ad8d",
          500: "#2F6B4F",
          600: "#265840",
          700: "#1f4734",
          800: "#193a2b",
          900: "#152e22",
          950: "#0f2118",
        },
        terracotta: {
          DEFAULT: "#D97757",
          light: "#f0b7a4",
          dark: "#b85c3e",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -18px rgb(24 35 29 / 0.22)",
        card: "0 1px 2px rgb(24 35 29 / 0.04), 0 12px 28px -18px rgb(24 35 29 / 0.16)",
        "card-hover": "0 2px 4px rgb(24 35 29 / 0.05), 0 22px 44px -22px rgb(47 107 79 / 0.28)",
        demo: "0 36px 80px -32px rgb(16 24 20 / 0.65), inset 0 1px 0 rgb(255 255 255 / 0.12)",
      },
    },
  },
  plugins: [],
};
