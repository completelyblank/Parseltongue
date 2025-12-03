/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          300: '#ffd700',
          400: '#ffcc00',
          500: '#ffb700',
          600: '#ff9900',
          neon: '#ffd700',
        },
        emerald: {
          300: '#00ff41',
          400: '#00dd38',
          500: '#00bb30',
          600: '#009922',
          neon: '#00ff41',
        },
      },
      animation: {
        'wand-swipe': 'wandSwipe 0.3s ease-out',
        'sparkle': 'sparkle 0.6s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        wandSwipe: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateX(0)', opacity: '0.1' },
        },
        sparkle: {
          '0%': { transform: 'scale(0) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(180deg)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 215, 0, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 215, 0, 0.8)' },
        },
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(255, 215, 0, 0.5)',
        'gold-glow-lg': '0 0 40px rgba(255, 215, 0, 0.7)',
      },
    },
  },
  plugins: [],
}
