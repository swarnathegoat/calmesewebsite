/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#fff7fa',
          100: '#fdebf3',
          200: '#f8d5e4',
          300: '#efb4cf',
          400: '#e98db6',
          500: '#df6395',
          600: '#c9457d',
          700: '#a82d63',
          800: '#8c2855',
          900: '#681d40',
          950: '#3b1026',
        },
        cream: {
          50: '#ffffff',
          100: '#fffafd',
          200: '#fff2f7',
          300: '#fce3ee',
        },
        clay: {
          100: '#fff0f5',
          200: '#f9d9e7',
          300: '#f3b8d0',
          400: '#ed8eb7',
          500: '#d85b91',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Nunito Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
