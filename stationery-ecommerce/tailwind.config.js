/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B6B', // coral
        secondary: '#4ECDC4', // teal
        accent: '#FFE66D', // yellow
        pastel: {
          mint: '#A8E6CF',
          lavender: '#DDA0DD',
          peach: '#FFDAB9',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
    },
  },
  plugins: [],
}