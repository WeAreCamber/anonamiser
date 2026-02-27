/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: '2rem',
    },
    extend: {
      fontFamily: {
        serif: ['"Times New Roman"', 'Times', 'serif'],
        mono: ['"Courier New"', 'Courier', 'monospace'],
        sans: ['"Comic Sans MS"', '"Comic Sans"', 'cursive'], // For headers or specific "bad" design choices
      },
      colors: {
        bg: '#FFF8DC', // Cornsilk
        primary: '#0000FF', // Standard blue link
        visited: '#800080', // Purple visited link
        secondary: '#C0C0C0', // Windows 95 grey
        alert: '#FF0000', // Red for warnings
      },
      boxShadow: {
        'outset': '3px 3px 0px #000000', // Hard shadow
        'inset': 'inset 2px 2px 0px #808080, inset -2px -2px 0px #ffffff', // Windows 95 inset
        'beveled': 'inset 2px 2px 0px #ffffff, inset -2px -2px 0px #808080', // Windows 95 outset
      }
    },
  },
  plugins: [],
};