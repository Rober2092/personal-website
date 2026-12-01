module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      colors: {
        ink: '#0e1726',
        paper: '#f6f3ec',
        card: '#fffdf8',
        line: '#ddd6c7',
        muted: '#566070',
        accent: '#d9480f',
        accentDark: '#b63a0a',
        // used by the previous design in src/components
        primary: '#0a192f',
        secondary: '#8892b0',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        raleway: ['Raleway', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
