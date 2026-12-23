/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"EB Garamond"', 'Georgia', 'serif'],
        heading: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        body: ['Inter', '"Space Grotesk"', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#9333EA',
          dark: '#6B21A8',
          light: '#F3E8FF',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          secondary: '#F8F7FA',
          border: '#E9E5ED',
        },
        ink: {
          heading: '#18151F',
          body: '#55515D',
        },
      },
    },
  },
  plugins: [],
};
