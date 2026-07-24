/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0A1628',
          'navy-light': '#132238',
          teal: '#00C9A7',
          'teal-dark': '#00A88A',
          gold: '#F4B942',
          sky: '#4A90D9',
          coral: '#FF6B6B',
          mist: '#F0F4F8',
          slate: '#64748B',
        },
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'route-draw': 'routeDraw 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        routeDraw: {
          '0%, 100%': { strokeDashoffset: '100' },
          '50%': { strokeDashoffset: '0' },
        },
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(10, 22, 40, 0.08)',
        'card-hover': '0 12px 40px -8px rgba(10, 22, 40, 0.15)',
        glow: '0 0 40px rgba(0, 201, 167, 0.2)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
