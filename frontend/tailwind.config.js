/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0052FF',
          dark: '#003ECC',
          light: '#3374FF',
          50: '#EEF4FF',
          100: '#D9E6FF',
          500: '#0052FF',
          600: '#0047E0',
        },
        navy: {
          DEFAULT: '#0C1B33',
          dark: '#081223',
          light: '#162847',
          card: '#102240',
        },
        accent: {
          teal: '#00C39A',
          cyan: '#00BCD4',
          blue: '#0052FF',
          dark: '#0B1B3D',
        },
        body: {
          text: '#58647A',
          heading: '#0C1B33',
          bg: '#F8FAFC',
          light: '#F3F6FA',
        }
      },
      fontFamily: {
        sans: ['Inter', '"Plus Jakarta Sans"', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        heading: ['Inter', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'marquee': 'marquee 25s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
