/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        "bordo": "#5c0120",
        "amarelo": "#fcecae",
        "marrom": "#b37647",
        "rosa": "#ffedf1"
      },
    },
  },
  plugins: [],
};
