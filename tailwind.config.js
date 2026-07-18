/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6F4E37',
        'primary-dark': '#523A29',
        secondary: '#C89B6D',
        background: '#FFF8F2',
        ink: '#2C2C2C',
        accent: '#E8D7C5',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(111, 78, 55, 0.25)',
        card: '0 8px 24px -8px rgba(44, 44, 44, 0.15)',
      },
      borderRadius: {
        xl2: '1.5rem',
      },
      keyframes: {
        steam: {
          '0%, 100%': { transform: 'translateY(0) scaleX(1)', opacity: '0.35' },
          '50%': { transform: 'translateY(-12px) scaleX(1.15)', opacity: '0.6' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        steam: 'steam 3.5s ease-in-out infinite',
        floatSlow: 'floatSlow 6s ease-in-out infinite',
        fadeUp: 'fadeUp 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
};
