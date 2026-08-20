/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Crimson Text', 'serif'],
        'sans': ['Oswald', 'sans-serif'],
      },
      colors: {
        'carbon': '#0f0f0f',
        'oxblood': '#8b0000',
        'asphalt': '#2d2d2d',
        'dirty-white': '#f5f5f5',
        'grunge-red': '#a91b1b',
        'street-gray': '#4a4a4a',
      },
      backgroundImage: {
        'grunge-texture': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle r='1.765' cx='3' cy='3'/%3E%3Ccircle r='1.765' cx='57' cy='57'/%3E%3Ccircle r='1.765' cx='18' cy='15'/%3E%3Ccircle r='1.765' cx='42' cy='45'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'hero-pattern': "linear-gradient(135deg, rgba(15,15,15,0.9) 0%, rgba(139,0,0,0.1) 100%)",
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glitch': 'glitch 0.3s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};