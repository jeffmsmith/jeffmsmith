/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        // Light theme
        surface: {
          DEFAULT: "#ffffff",
          dim: "#f8f9fa",
          border: "#e5e7eb",
        },
        text: {
          DEFAULT: "#1a1a2e",
          muted: "#6b7280",
        },
        accent: "#a78bfa",
        accentHover: "#8b5cf6",
        // Dark theme overrides (used via dark: prefix)
        // In dark mode, Tailwind uses classes applied to <html>
      },
    },
  },
  plugins: [],
};
