/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'alx-red': '#E03546',
        'alx-dark': '#1A202C',
        'alx-gray': '#2D3748',
      },
    },
  },
  plugins: [],
}