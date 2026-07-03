import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FBF6EC",
          100: "#F5EEDF",
          200: "#EDE2CB",
        },
        ink: {
          DEFAULT: "#241B14",
          soft: "#4A3B2E",
        },
        saffron: {
          DEFAULT: "#E8720C",
          50: "#FDF0E3",
          400: "#F2934A",
          600: "#C75A05",
          700: "#9C4404",
        },
        maroon: {
          DEFAULT: "#7A1F1F",
          700: "#5C1616",
          900: "#3A0E0E",
        },
        gold: {
          DEFAULT: "#C9962C",
          300: "#E4C170",
          600: "#A87A1C",
        },
        temple: {
          bg: "#150F0A",
          card: "#1F1710",
          card2: "#271D14",
          border: "#3A2C1E",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        deva: ["var(--font-deva)", "sans-serif"],
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(232,114,12,0.18), transparent 60%)",
        "diya-glow":
          "radial-gradient(circle, rgba(255,183,77,0.55) 0%, rgba(255,140,0,0.15) 45%, transparent 70%)",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.82", transform: "scale(0.96)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        flicker: "flicker 2.4s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "fade-up": "fade-up 0.7s ease-out forwards",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(122,31,31,0.18)",
        "soft-dark": "0 8px 30px -12px rgba(0,0,0,0.5)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
