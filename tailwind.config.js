/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Cormorant Garamond'", "'Alexandria'", "Georgia", "serif"],
        sans: ["'Quicksand'", "'Alexandria'", "sans-serif"],
      },
    },
  },
  plugins: [],
};