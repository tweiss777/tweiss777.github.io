/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0f0f1e',
        panel: '#12122a',
        mist: '#d0e1e8',
        cyan: '#7eeef7',
        blue: '#4facfe',
        violet: '#c084fc',
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        body: ['Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      maxWidth: {
        content: '1120px',
      },
      boxShadow: {
        window: '0 20px 60px rgba(45, 27, 105, 0.5)',
      },
    },
  },
  plugins: [],
};
