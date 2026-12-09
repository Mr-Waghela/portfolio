/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./scripts/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        brand: "#425bb5",
        "blog-paper": "#f3f6f6",
        "blog-ink": "#172027",
        "blog-muted": "#52616a",
        "blog-blue": "#244b9b",
        "blog-coral": "#bf472e",
        "blog-line": "#d3dcde",
        "portfolio-muted": "#555555",
      },
      fontFamily: {
        sans: ["Open Sans", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
        lato: ["Lato", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
        code: ["Source Code Pro", "monospace"],
      },
      keyframes: {
        "fade-rise": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-rise": "fade-rise 300ms ease-out both",
      },
    },
  },
  plugins: [],
};