/** @type {import('tailwindcss').Config} */

export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "summer-green": {
          50: "#f4f9f6",
          100: "#dcebe2",
          200: "#b9d6c4",
          300: "#8ab79e",
          400: "#679a80",
          500: "#4d7f66",
          600: "#3c6552",
          700: "#335244",
          800: "#2c4339",
          900: "#273a30",
          950: "#13201b",
        },
      },
    },
  },
  plugins: [],
};
