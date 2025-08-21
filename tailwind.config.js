/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        smoothUp: {
          "0%": { transform: "translateY(20px)" },
          "50%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(20px)" },
        },
        ripple: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
      },
      animation: {
        smoothUp: "smoothUp 2s ease-in-out infinite",
        ripple: "ripple 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
