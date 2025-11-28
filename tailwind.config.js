/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Poppins"', 'ui-sans-serif', 'system-ui'],
        body: ['"Inter"', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        brand: {
          primary: '#f97316',
          secondary: '#fb7185',
          accent: '#22d3ee',
          dark: '#0f172a',
          light: '#fff7ed',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle, rgba(251,113,133,0.35), transparent 60%)',
      },
    },
  },
  plugins: [],
};

