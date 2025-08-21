/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6D28D9",   // violet-ish
        accent: "#96C9F4",
        brand: "#0F67B1"
      }
    }
  },
  plugins: []
};
