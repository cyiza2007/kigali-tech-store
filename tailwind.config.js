/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rwanda-red': '#FD523D',
        'rwanda-yellow': '#FACC15',
        'rwanda-green': '#10B981',
      }
    },
  },
  plugins: [],
}
