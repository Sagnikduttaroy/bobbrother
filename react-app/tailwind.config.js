/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        surface: 'var(--surface)',
        card: 'var(--card)',
        'card-hover': 'var(--card-hover)',
        foreground: 'var(--foreground)',
        'muted-foreground': 'var(--muted-foreground)',
        'subtle-foreground': 'var(--subtle-foreground)',
        border: 'var(--border)',
        'border-medium': 'var(--border-medium)',
        accent: {
          DEFAULT: 'var(--accent)',
          hover: 'var(--accent-hover)',
          gold: 'var(--accent-gold)',
          green: 'var(--whatsapp)'
        }
      },
      fontFamily: {
        display: ['Anton', 'sans-serif'],
        condensed: ['Bebas Neue', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      boxShadow: {
        'glow-red': '0 0 45px rgba(255, 59, 48, 0.22)'
      }
    },
  },
  plugins: [],
}
