import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFBF7',
          100: '#F9F5ED',
          200: '#F2EBD9',
          300: '#E8DCC3',
          400: '#D9C9A3',
          500: '#C9B483',
        },
        gold: {
          300: '#E8C97A',
          400: '#D4AF37',
          500: '#B8960C',
          600: '#9A7B0A',
        },
        walnut: {
          100: '#D4B896',
          200: '#B8956A',
          300: '#8B6347',
          400: '#6B4C35',
          500: '#4A3728',
          600: '#2F2218',
        },
        ivory: '#FFFFF0',
        sand: '#C2A87A',
      },
      fontFamily: {
        cormorant: ['Cormorant Garamond', 'Georgia', 'serif'],
        playfair: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #F9F5ED 0%, #EDE0C8 50%, #D9C9A3 100%)',
        'dark-gradient': 'linear-gradient(135deg, #2F2218 0%, #4A3728 50%, #6B4C35 100%)',
        'gold-shimmer': 'linear-gradient(90deg, #B8960C, #D4AF37, #E8C97A, #D4AF37, #B8960C)',
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
        'float': 'float 3s ease-in-out infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGold: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
      },
      boxShadow: {
        'luxury': '0 4px 24px rgba(184, 150, 12, 0.15), 0 2px 8px rgba(0,0,0,0.08)',
        'luxury-lg': '0 8px 48px rgba(184, 150, 12, 0.2), 0 4px 16px rgba(0,0,0,0.12)',
        'card': '0 2px 16px rgba(74, 55, 40, 0.1)',
        'card-hover': '0 8px 32px rgba(74, 55, 40, 0.2)',
      },
    },
  },
  plugins: [],
};

export default config;
