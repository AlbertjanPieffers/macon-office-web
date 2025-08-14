/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        macon: {
          bg: '#082231',
          card: '#0c3550'
        }
      },
      borderRadius: { '2xl': '1rem' }
    }
  },
  plugins: []
}
