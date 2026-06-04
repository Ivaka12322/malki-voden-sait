/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        jost: ['Jost', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#F5F0E8',
        forest: '#1E3A2A',
        moss: '#4A7C5F',
        earth: '#8B6040',
        stone: '#D4C9B0',
        gold: '#C9A96E',
      },
      maxWidth: {
        content: '1320px',
      },
    },
  },
  plugins: [],
};
