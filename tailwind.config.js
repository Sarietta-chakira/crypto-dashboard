/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B0E14',
        surface: '#12161F',
        surface2: '#171C27',
        ink: '#E7EAF0',
        inkmuted: '#7B8496',
        gain: '#2FD98A',
        loss: '#F0466B',
        accent: '#5B8CFF',
        hairline: '#232935',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(0,0,0,0.4), 0 1px 1px 0 rgba(0,0,0,0.3)',
      },
    },
  },
  plugins: [],
}
