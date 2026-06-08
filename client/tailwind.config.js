/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ["'Syne'", 'sans-serif'],
        dm: ["'DM Sans'", 'sans-serif'],
      },
      colors: {
        bg: {
          primary:   '#0a0a0f',
          secondary: '#111118',
          surface:   '#1e1e2a',
          hover:     '#1a1a24',
        },
        accent: {
          purple: '#7c6fff',
          green:  '#5de8c5',
        },
      },
      animation: {
        'pulse-slow': 'pulse 3s infinite',
      },
    },
  },
  plugins: [],
}
