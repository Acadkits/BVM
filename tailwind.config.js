/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#C22B1F',
          redDark: '#8F1E15',
          yellow: '#FFC933',
          yellowDark: '#E5A800',
          cream: '#FFF7EA',
          ink: '#231A12',
        },
      },
      fontFamily: {
        display: ['"Archivo Black"', 'system-ui', 'sans-serif'],
        sans: ['"Rubik"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        chunky: '1.25rem',
      },
      boxShadow: {
        card: '0 4px 20px rgba(35,26,18,0.08)',
        pop: '0 6px 0 rgba(35,26,18,0.85)',
      },
    },
  },
  plugins: [],
};
