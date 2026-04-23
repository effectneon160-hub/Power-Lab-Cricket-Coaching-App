
export default {
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF6B2C',
          green: '#00E676',
          dark: '#0A0A0F',
          card: '#14141F',
          surface: '#1C1C2E',
          border: '#2A2A3E',
          muted: '#6B6B8A',
          light: '#F0F0F5'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
