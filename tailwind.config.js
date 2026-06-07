/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#030712', // Deep near-black background
        darkCard: 'rgba(15, 23, 42, 0.4)', // Glassmorphic card fill
        brandBlue: {
          light: '#3b82f6',
          DEFAULT: '#0066FF',
          dark: '#1d4ed8',
          glow: '#00F0FF'
        },
        brandCyan: '#00F0FF',
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out infinite 3s',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: 0.8, filter: 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.4))' },
          '50%': { opacity: 1, filter: 'drop-shadow(0 0 20px rgba(0, 102, 255, 0.8))' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
