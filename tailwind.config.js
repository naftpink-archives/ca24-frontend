/** @type {import('tailwindcss').Config} */

// Semantic colors are CSS variables (see src/main.css) so the dark/light theme
// can be switched at runtime by toggling the `light` class on <html>.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

module.exports = {
  content: ["./src/**/*.{tsx,ts,jsx}"],
  theme: {
    extend: {
      colors: {
        page: token("page"),
        surface: token("surface"),
        raised: token("raised"),
        ink: token("ink"),
        muted: token("muted"),
        accent: token("accent"),
      },
    },
  },
  plugins: [],
}
