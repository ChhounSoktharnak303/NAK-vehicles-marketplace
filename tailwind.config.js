// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',      // Main dark background
        primary: '#ffffff',         // Primary text color (white)
        secondary: '#a1a1aa',      // Secondary text color (gray)
        accent: '#facc15',          // Yellow accent
      },
      backgroundImage: {
        'hero-pattern': "url('/images/hero-bg.jpg')",
        'stats-pattern': "url('/images/stats-bg.jpg')",
      },
    },
  },
  plugins: [],
}