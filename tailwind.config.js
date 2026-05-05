/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Kigali/Rwanda theme colors
        rwanda: {
          blue: '#0055A4',
          yellow: '#FCDD09',
          green: '#1A8F39',
          dark: '#0D3B66',
          light: '#E8F4F8'
        }
      }
    },
  },
  plugins: [],
}
