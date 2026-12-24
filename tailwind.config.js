/** @type {import('tailwindcss').Config} */
// 顏色和字級寫在 src/styles/base.css 的 CSS 變數裡，說明見 DESIGN.md
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
