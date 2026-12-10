/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./dark.html",
    "./src/**/*.{html,js}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
