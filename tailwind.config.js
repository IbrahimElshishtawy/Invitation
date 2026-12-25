/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        royalGold: '#B88632',
        antiqueGold: '#D4AF72',
        burgundy: '#64151C',
        deepRed: '#8B101C',
        ivory: '#FFF9EC',
        elegantBlack: '#17130F',
      },
      fontFamily: {
        ruqaa: ['Aref Ruqaa', 'Amiri', 'serif'],
        amiri: ['Amiri', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
      },
      boxShadow: {
        'royal-gold': '0 0 35px rgba(184, 134, 50, 0.32)',
        'royal-card': '0 24px 64px rgba(23, 19, 15, 0.48), 0 0 0 1px rgba(212, 175, 114, 0.35)',
        'ivory-panel': '0 20px 55px rgba(23, 19, 15, 0.35), inset 0 0 0 1px rgba(184, 134, 50, 0.35)',
      },
      animation: {
        'gold-float': 'goldFloat linear infinite',
        'pulse-royal': 'pulseRoyal 2.6s ease-in-out infinite',
      },
      keyframes: {
        goldFloat: {
          '0%': { transform: 'translateY(105vh) translateX(0) scale(0.8)', opacity: '0' },
          '15%': { opacity: '0.65' },
          '85%': { opacity: '0.55' },
          '100%': { transform: 'translateY(-10vh) translateX(24px) scale(1.1)', opacity: '0' },
        },
        pulseRoyal: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212, 175, 114, 0.55)' },
          '50%': { boxShadow: '0 0 0 14px rgba(212, 175, 114, 0)' },
        },
      },
    },
  },
  plugins: [],
}
