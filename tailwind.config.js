/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0907',
          panel: '#15110D',
          raised: '#1C1712',
          border: '#332821',
        },
        bone: {
          DEFAULT: '#FAF6F0',
          panel: '#FFFFFF',
          raised: '#F3ECE2',
          border: '#E5DACB',
        },
        brass: {
          50: '#FBF4DF',
          100: '#F3E2AE',
          200: '#E6CA7C',
          300: '#D7B660',
          400: '#C9A24B',
          500: '#A9823A',
          600: '#8A6A2E',
          700: '#6B5124',
        },
        ember: {
          50: '#FDE8DF',
          100: '#FAC5B0',
          200: '#F39A77',
          300: '#EC7950',
          400: '#E8633A',
          500: '#C7491F',
          600: '#A23A18',
          700: '#7A2C13',
        },
        bonewhite: '#F5EDE4',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'brass-glow': '0 0 30px -5px rgba(201,162,75,0.35)',
        'ember-glow': '0 0 40px -8px rgba(232,99,58,0.45)',
        'soft-xl': '0 25px 50px -12px rgba(0,0,0,0.4)',
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      animation: {
        'spin-slow': 'spin 18s linear infinite',
        'spin-slower': 'spin 32s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 1.5s infinite',
        'flicker': 'flicker 4s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-18px) translateX(6px)' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.85' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
