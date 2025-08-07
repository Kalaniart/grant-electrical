/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'royal-blue': '#002366',
        'electric-white': '#FFFFFF',
        'light-gray': '#F3F4F6',
      }
    },
  },
  plugins: [],
};