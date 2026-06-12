import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1e40af",
        secondary: "#0369a1",
        accent: "#0f766e",
        dark: {
          bg: "#0f172a",
          card: "#1a2744",
          border: "#2d3e50",
        },
        light: {
          bg: "#f9fafb",
          card: "#ffffff",
          border: "#e5e7eb",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "grid-pattern":
          "linear-gradient(0deg, transparent 24%, rgba(30, 64, 175, 0.03) 25%, rgba(30, 64, 175, 0.03) 26%, transparent 27%, transparent 74%, rgba(30, 64, 175, 0.03) 75%, rgba(30, 64, 175, 0.03) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(30, 64, 175, 0.03) 25%, rgba(30, 64, 175, 0.03) 26%, transparent 27%, transparent 74%, rgba(30, 64, 175, 0.03) 75%, rgba(30, 64, 175, 0.03) 76%, transparent 77%, transparent)",
      },
      backgroundSize: {
        "grid-size": "50px 50px",
      },
      animation: {
        "gradient-shift": "gradient-shift 6s ease infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "float": "float 3s ease-in-out infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": {
            backgroundPosition: "0% 50%",
          },
          "50%": {
            backgroundPosition: "100% 50%",
          },
        },
        "glow-pulse": {
          "0%, 100%": {
            boxShadow: "0 0 5px rgba(59, 130, 246, 0.5)",
          },
          "50%": {
            boxShadow: "0 0 20px rgba(59, 130, 246, 0.8)",
          },
        },
        "float": {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },
      },
    },
  },
  darkMode: "class",
  plugins: [],
};

export default config;
