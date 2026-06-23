/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#E1F5EE',
          600: '#0F6E56',
          700: '#0B5A45',
        },
      },
    },
  },
  plugins: [],
};
