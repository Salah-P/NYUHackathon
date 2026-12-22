/** @type {import('tailwindcss').Config} */
const { fontFamily } = require('tailwindcss/defaultTheme')
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["Outfit", "Inter", "Poppins", ...fontFamily.sans],
      },
      colors: {
        background: "#090909",
        foreground: "#F4F0E8",
        card: "#171717",
        navbar: "#090909",
        primary: "#D7FF65",
        "primary-foreground": "#090909",
        "primary-hover": "#C3EB50",
        "primary-dark": "#090909",
        muted: "#171717",
        "muted-foreground": "#A69B8E",
        accent: "#C3EB50",
        border: "#292B25",
        "wasla-blue": "#D7FF65",
        "blue-bright": "#C3EB50",
        "wasla-gold": "#D7FF65",
        "gold-dark": "#C3EB50",
        "gold-hover": "#C3EB50",
        "gold-hov-dark": "#C3EB50",
        "card-dark": "#171717",
        navy: "#090909",
        "light-bg": "#090909",
        "secondary-gray": "#A69B8E",
        white: "#FFFFFF",
        black: "#000000",
      },
      backgroundImage: {
        "gradient-wasla-blue": "linear-gradient(90deg, #D7FF65 0%, #C3EB50 100%)",
        "gradient-wasla-gold": "linear-gradient(90deg, #D7FF65 0%, #C3EB50 100%)",
        "gradient-wasla-gold-hover": "linear-gradient(90deg, #C3EB50 0%, #D7FF65 100%)",
      },
      letterSpacing: {
        wider: "0.05em",
        wide: "0.03em",
      },
      borderRadius: {
        fullpill: "1.5rem",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
