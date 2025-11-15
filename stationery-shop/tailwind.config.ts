import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: '#f0fdf7',
          100: '#dcfce9',
          200: '#B8E6D5',
          300: '#9dd9c3',
          400: '#6ec9a8',
          500: '#4ab894',
          600: '#2d9d7a',
          700: '#1f7d62',
          800: '#1a6350',
          900: '#165242',
        },
        lavender: {
          50: '#faf8ff',
          100: '#f3f0ff',
          200: '#E6D5F5',
          300: '#d8bfed',
          400: '#c49ee0',
          500: '#b07dd1',
          600: '#9b5fc2',
          700: '#8447a8',
          800: '#6f3b8a',
          900: '#5c3271',
        },
        peach: {
          50: '#fff8f5',
          100: '#ffefe8',
          200: '#FFD4C4',
          300: '#ffbfa8',
          400: '#ffa07a',
          500: '#ff8a5c',
          600: '#ff6b3d',
          700: '#f04e1f',
          800: '#c73d15',
          900: '#a43316',
        },
        coral: {
          50: '#fff5f5',
          100: '#ffe3e3',
          200: '#ffcccc',
          300: '#ffaaaa',
          400: '#ff8888',
          500: '#FF6B6B',
          600: '#ff4d4d',
          700: '#e63939',
          800: '#cc2929',
          900: '#991f1f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 10px 40px -10px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
