/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pcos-red': '#D00000',
        'pcos-pink': '#FF4D6D',
        'pcos-light': '#FFF0F3',
      },
    },
  },
  plugins: [],
}