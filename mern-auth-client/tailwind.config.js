/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e3a8a', // Dark blue
        secondary: '#1f2937', // Dark gray
        accent: '#374151', // Medium gray
        muted: '#6b7280', // Light gray
        dark: '#111827', // Very dark gray
        'dark-blue': '#1e40af',
        'darker-blue': '#1e3a8a',
        'navy': '#0f172a',
        'slate': {
          750: '#334155',
          850: '#1e293b',
          950: '#0f172a'
        }
      },
      fontFamily: {
        'outfit': ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
