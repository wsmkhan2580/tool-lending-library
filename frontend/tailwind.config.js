/** @type {import('tailwindcss').Config} */
// Tailwind's default spacing scale is already 4px-based:
// 1 = 4px, 2 = 8px, 4 = 16px, 6 = 24px, 8 = 32px, 12 = 48px.
// We rely on these built-in utilities throughout the app instead of
// arbitrary values, so no spacing overrides are needed here.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
};
