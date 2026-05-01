export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui']
      },
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d8efff',
          500: '#2589ff',
          600: '#126be8',
          900: '#123766'
        }
      }
    }
  },
  plugins: []
};
