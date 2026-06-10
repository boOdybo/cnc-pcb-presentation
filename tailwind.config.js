/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        cairo: ['Cairo', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
      },
      colors: {
        // Dark Theme (Default)
        dark: {
          bg: '#0A1628',
          surface: '#0F1F38',
          border: '#1A3050',
        },
        // Accent Colors
        gold: {
          DEFAULT: '#C8960C',
          light: '#E8B84D',
          dark: '#9A7200',
          50: '#FFF8E7',
          100: '#FFEDB8',
          500: '#C8960C',
          600: '#A67A00',
        },
        petrol: {
          DEFAULT: '#1D6FA4',
          light: '#2A8FD4',
          dark: '#154F78',
        },
        eng: {
          green: '#2D7D46',
          'green-light': '#3DA55C',
        },
        warm: {
          white: '#F8F5EE',
          gray: '#E8E4DB',
        },
        danger: '#E74C3C',
        // PCB Green Theme
        pcb: {
          bg: '#0B3D0B',
          accent: '#00B894',
          text: '#E8F5E9',
        },
        // Engineering Blue Theme
        blue: {
          bg: '#0D1B2A',
          accent: '#48CAE4',
          text: '#E0FBFC',
          surface: '#1B2838',
        },
        // Industrial Gray Theme
        industrial: {
          bg: '#2D3436',
          accent: '#FDCB6E',
          text: '#DFE6E9',
          surface: '#3D3F41',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'fade-in-right': 'fadeInRight 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'slide-up': 'slideUp 0.5s ease-out forwards',
        'pulse-gold': 'pulseGold 2s infinite',
        'spin-slow': 'spin 8s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(200,150,12,0.3)' },
          '50%': { boxShadow: '0 0 25px rgba(200,150,12,0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(200,150,12,0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(200,150,12,0.5), 0 0 40px rgba(200,150,12,0.2)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
