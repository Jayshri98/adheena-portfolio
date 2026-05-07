/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"Bricolage Grotesque"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        bg: '#0B0B0C',
        surface: '#131316',
        'surface-2': '#1A1A1E',
        border: '#26262B',
        'border-soft': '#1C1C20',
        text: '#F4F4F5',
        'text-soft': '#9A9AA1',
        'text-dim': '#5A5A60',
        accent: '#C8FF3D',
        'accent-dim': 'rgba(200, 255, 61, 0.12)',
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.03em',
      },
    },
  },
  plugins: [],
}
