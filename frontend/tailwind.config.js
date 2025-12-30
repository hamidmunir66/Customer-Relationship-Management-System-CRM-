/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        galaxy: "#0b1020",
        glass: "rgba(255,255,255,0.12)",
        neon: "#8b9cff",
        textPrimary: "#f9fafb",
        textSecondary: "#d1d5db",
      },
    },
  },
  plugins: [],
};
