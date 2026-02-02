/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        valentine: {
          50: '#fff0f3',
          100: '#ffc2d1',
          200: '#ff8fa3',
          300: '#ff5c8a',
          400: '#ff4d6d',
          500: '#c9184a',
          600: '#a4133c',
          700: '#800f2f',
          800: '#590d22',
          900: '#2b0710',
        },
        'hot-pink': '#ff006e',
        'plum': '#4a0a1d',
        'beige': '#f3e6d5',
      },
      fontFamily: {
        script: ['"Dancing Script"', 'cursive'],
        sans: ['"Nunito"', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      animation: {
        'rise': 'rise 10s linear infinite',
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'firework': 'firework 1.2s ease-out forwards',
        'gravity': 'gravity 1.2s ease-in forwards',
        'strong-gravity': 'strong-gravity 2.5s ease-in forwards',
        'travel': 'travel 1.2s ease-out forwards',
        'draw-trail': 'draw-trail 1.2s ease-out forwards',
        'fall': 'fall 6s linear infinite',
        'sway': 'sway 3s ease-in-out infinite',
        'confetti-spin': 'confetti-spin 2.5s linear infinite',
        'blast': 'blast 0.8s ease-out forwards',
        'shake': 'shake 0.2s ease-in-out infinite',
      },
      keyframes: {
        rise: {
          '0%': { transform: 'translateY(0) scale(0.5)', opacity: '0' },
          '10%': { opacity: '0.8' },
          '100%': { transform: 'translateY(-120vh) scale(1.2)', opacity: '0' },
        },
        firework: {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(var(--tx), var(--ty)) scale(0)', opacity: '0' },
        },
        blast: {
          '0%': { transform: 'translate(0, 0) scale(1)', opacity: '1' },
          '100%': { transform: 'translate(var(--tx), var(--ty)) scale(0.8)', opacity: '1' },
        },
        gravity: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(120px)' }
        },
        'strong-gravity': {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        travel: {
          '0%': { 'offset-distance': '0%' },
          '100%': { 'offset-distance': '100%' }
        },
        'draw-trail': {
          '0%': { 'stroke-dashoffset': '3000' },
          '100%': { 'stroke-dashoffset': '0' }
        },
        fall: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '0' },
          '20%': { opacity: '0.8' },
          '100%': { transform: 'translateY(110vh) rotate(360deg)', opacity: '0' }
        },
        sway: {
          '0%, 100%': { transform: 'translateX(-20px)' },
          '50%': { transform: 'translateX(20px)' }
        },
        'confetti-spin': {
          '0%': { transform: 'rotate(0deg) rotateX(0deg)' },
          '100%': { transform: 'rotate(720deg) rotateX(360deg)' }
        },
        shake: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-5deg)' },
          '75%': { transform: 'rotate(5deg)' },
        }
      }
    },
  },
  plugins: [],
}