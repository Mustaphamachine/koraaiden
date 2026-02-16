/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-black': '#000000',
        'deep-black': '#0a0a0a',
        'charcoal': '#1a1a1a',
        'neon-green': '#7FFF00',
        'electric-lime': '#BFFF00',
        'pure-white': '#FFFFFF',
        'light-gray': '#E5E5E5',
        'dark-gray': '#333333',
      },
      fontFamily: {
        'heading': ['Orbitron', 'Exo 2', 'Rajdhani', 'sans-serif'],
        'body': ['Inter', 'Montserrat', 'Poppins', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.875rem', { lineHeight: '1.25rem' }],
        'sm': ['1rem', { lineHeight: '1.5rem' }],
        'base': ['1.125rem', { lineHeight: '1.75rem' }],
        'lg': ['1.25rem', { lineHeight: '1.75rem' }],
        'xl': ['1.5rem', { lineHeight: '2rem' }],
        '2xl': ['1.75rem', { lineHeight: '2.25rem' }],
        '3xl': ['2rem', { lineHeight: '2.5rem' }],
        '4xl': ['2.5rem', { lineHeight: '3rem' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
        '7xl': ['4.5rem', { lineHeight: '1.1' }],
        '8xl': ['6rem', { lineHeight: '1.1' }],
        '9xl': ['8rem', { lineHeight: '1.1' }],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #7FFF00, 0 0 10px #7FFF00' },
          '100%': { boxShadow: '0 0 10px #7FFF00, 0 0 20px #7FFF00, 0 0 30px #7FFF00' },
        }
      }
    },
  },
  plugins: [],
}

