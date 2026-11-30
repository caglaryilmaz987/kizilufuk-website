/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        crimson: {
          400: '#ff6b4a',
          500: '#e63e1c',
          600: '#c73015',
          700: '#a02510',
        },
        horizon: {
          400: '#ff9d4a',
          500: '#f07a1c',
        },
        dark: {
          900: '#060810',
          800: '#0c0f1a',
          700: '#111624',
          600: '#181f30',
          500: '#1e273c',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { textShadow: '0 0 10px rgba(230, 62, 28, 0.5)' },
          '100%': { textShadow: '0 0 20px rgba(230, 62, 28, 0.9), 0 0 40px rgba(230, 62, 28, 0.4)' },
        },
      },
    },
  },
  plugins: [],
}
