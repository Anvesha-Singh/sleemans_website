/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sky:    { DEFAULT:'#38BDF8', dark:'#0284C7', light:'#E0F2FE' },
        brand:  { DEFAULT:'#F97316', dark:'#EA580C', light:'#FFF7ED' },
        ink:    '#0F172A',
        'brand-shell': '#F8FAFC',
      },
      fontFamily: {
        display: ['"Archivo Black"', 'sans-serif'],
        body:    ['"Manrope"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}