/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",   // scans everything in src
    "./pages/**/*.{js,jsx,ts,tsx}", // 👈 add this if you put files directly in /pages
    "./components/**/*.{js,jsx,ts,tsx}", // 👈 add if you use a components folder
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
