/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ledger: {
          bg: '#EEF1F6',
          card: '#FFFFFF',
          ink: '#1F2937',
          line: '#DCE1EA',
          amber: '#D9A441',
          sage: '#4C9A6A',
          rust: '#C4573F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
