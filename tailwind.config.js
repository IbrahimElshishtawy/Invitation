/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FBF7F0',
          warm: '#F5EDE0',
          deep: '#EAE0CE',
        },
        gold: {
          DEFAULT: '#C9A25B',
          light: '#E6C98A',
          dark: '#9A7634',
        },
        crimson: {
          DEFAULT: '#7A1624',
          light: '#9E2334',
          dark: '#4D0C15',
        },
        espresso: '#2C1810',
      },
      fontFamily: {
        amiri: ['Amiri', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 35px rgba(201, 162, 91, 0.35)',
        'card-luxury': '0 24px 60px rgba(26, 11, 14, 0.35), 0 0 0 1px rgba(201, 162, 91, 0.25)',
      },
      animation: {
        'shimmer-slow': 'shimmerSlow 3s linear infinite',
        'petal-fall': 'petalFall linear infinite',
      },
      keyframes: {
        shimmerSlow: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        petalFall: {
          '0%': { transform: 'translateY(-10vh) translateX(0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.85' },
          '90%': { opacity: '0.75' },
          '100%': { transform: 'translateY(110vh) translateX(40px) rotate(360deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
