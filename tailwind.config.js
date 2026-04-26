/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}",
    "./hooks/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#1a1a1a",
        secondary: "#666666",
        accent: "#2563eb",
        "accent-light": "#dbeafe",
        background: "#f8f9fa",
        surface: "#ffffff",
        border: "#e5e7eb",
      },
    },
  },
  plugins: [],
}

