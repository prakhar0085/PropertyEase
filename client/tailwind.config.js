/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#09090b',       // Zinc 950 (clerk-style deep black/text)
          slate: '#71717a',      // Zinc 500 (modern muted text)
          primary: '#6366f1',    // Indigo 500 (premium brand primary)
          secondary: '#a855f7',  // Purple 500 (secondary CTA/highlights)
          accent: '#10b981',     // Emerald 500 (success indicators)
          light: '#fafafa',      // Zinc 50 (clean light background)
          card: '#ffffff',       // Pure white card background
          border: '#e4e4e7',     // Zinc 200 (subtle thin borders)
        }
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
        'premium-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
}
