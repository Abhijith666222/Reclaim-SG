/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        nea: {
          green: '#1B5E20',
          'green-light': '#E8F5E9',
          'green-dark': '#0D3D12',
        },
        accent: {
          amber: '#F59E0B',
          orange: '#EA580C',
          cyan: '#4FD1C5',
        },
        dark: {
          navy: '#0A0F1C',
          card: '#111827',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
