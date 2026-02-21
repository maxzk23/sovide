/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'soviet-red': '#cc0000', // Bright red for alerts/highlights
        'soviet-dark-red': '#8b0000', // Darker red for backgrounds
        'soviet-green': '#4d5d53', // Olive drab for UI backgrounds
        'soviet-accent': '#ffcc00', // Gold/Yellow for text highlights
        'crt-green': '#33ff00', // Phosphor green for terminal text
        'crt-amber': '#ffb000', // Amber for alternate terminal text
        'steel-gray': '#2b2b2b', // Dark background
        'soviet-paper': '#fdfbf7', // Off-white for document backgrounds
      },
      fontFamily: {
        'mono': ['"Share Tech Mono"', '"Courier Prime"', 'monospace'],
        'sans': ['"Inter"', 'sans-serif'],
        'stencil': ['"Black Ops One"', 'cursive'], // For headers
      },
      backgroundImage: {
        'noise': "url('/noise.png')", // Placeholder for noise texture if added later
      }
    },
  },
  plugins: [],
}
