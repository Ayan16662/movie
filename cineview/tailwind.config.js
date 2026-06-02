export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Bebas Neue'", "cursive"],
        body: ["'DM Sans'", "sans-serif"],
      },
      colors: {
        bg: "#0d0f14",
        surface: "#161a23",
        card: "#1c2133",
        border: "#2a2f42",
        orange: { DEFAULT: "#f97316", dark: "#ea580c" },
        red: { cinema: "#dc2626" },
      },
    },
  },
  plugins: [],
}
