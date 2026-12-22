/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // Paleta base "oscuro premium"
        ink: {
          950: '#06070d',
          900: '#0a0c15',
          850: '#0e111c',
          800: '#141827',
        },
        // Acentos
        accent: {
          cyan: '#22d3ee',
          violet: '#a78bfa',
          mint: '#34d399',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(34,211,238,0.15), 0 18px 50px -20px rgba(34,211,238,0.45)',
        'glow-violet': '0 0 0 1px rgba(167,139,250,0.15), 0 18px 50px -20px rgba(167,139,250,0.45)',
        card: '0 24px 60px -30px rgba(0,0,0,0.9)',
        navbar: '0 12px 40px -20px rgba(0,0,0,0.9)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(28px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideOut: {
          '0%': { opacity: '1', transform: 'translateX(0)' },
          '100%': { opacity: '0', transform: 'translateX(28px)' },
        },
        progress: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '33%': { transform: 'translate3d(40px, -34px, 0) scale(1.12)' },
          '66%': { transform: 'translate3d(-34px, 26px, 0) scale(0.94)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        'slide-in': 'slideIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'slide-out': 'slideOut 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'progress': 'progress 5s linear forwards',
        'fade-in': 'fadeIn 0.3s ease forwards',
        'fade-out': 'fadeOut 0.3s ease forwards',
        'scale-in': 'scaleIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) forwards',
        'pulse-slow': 'pulse 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'aurora': 'aurora 22s ease-in-out infinite',
        'shimmer': 'shimmer 2.6s linear infinite',
        'spin-slow': 'spinSlow 14s linear infinite',
      },
    },
  },
  plugins: [],
};
