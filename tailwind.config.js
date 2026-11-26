/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.tsx",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        brand: {
          forest: "#14532D",
          emerald: "#059669",
          light: "#D1FAE5",
        },
        background: "#F8FAF5",
      },
    },
  },
  plugins: [],
};