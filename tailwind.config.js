/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#7c3aed',
        secondary: '#a855f7',
        dark: '#0f0a1e',
        darker: '#080512',
        card: '#1a0f2e',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          from: { boxShadow: '0 0 20px #7c3aed' },
          to: { boxShadow: '0 0 40px #a855f7, 0 0 60px #7c3aed' },
        },
      },
    },
  },
  plugins: [],
}
