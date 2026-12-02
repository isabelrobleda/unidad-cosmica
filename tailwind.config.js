/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cosmos: {
          950: '#13121f', // fondo
          900: '#1a1930', // barra / tarjetas oscuras
          850: '#201f38',
          800: '#272644',
          line: '#34325a',
        },
        lila: { DEFAULT: '#a99bf5', strong: '#7c6cf0' },
        oro: '#e0a93b',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
