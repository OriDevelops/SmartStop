/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#0A2342',
        'transit-blue': '#1565C0',
        'transit-green': '#2E7D32',
      },
    },
  },
  plugins: [],
}

