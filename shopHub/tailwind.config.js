/** @type {import('tailwindcss').Config} */
export default {
  // telling tailwind where to look for class names
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  // dark mode using a css class on <html>
  darkMode: 'class',
  theme: {
    extend: {
      // custom brand colors for shopHub
      colors: {
        brand: {
          yellow: '#F59E0B',
          dark:   '#131921',
          navy:   '#232F3E',
        }
      },
      fontFamily: {
        sans: ['Segoe UI', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
