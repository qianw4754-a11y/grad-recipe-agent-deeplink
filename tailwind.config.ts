
import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f7ff",
          100: "#e9edff",
          200: "#cfd8ff",
          300: "#a5b5ff",
          400: "#7b92ff",
          500: "#536dff",
          600: "#3c53db",
          700: "#2f40ac",
          800: "#253486",
          900: "#1f2b6e"
        }
      },
      boxShadow: {
        soft: "0 8px 30px rgba(0,0,0,0.06)"
      },
      borderRadius: {
        "2xl": "1.25rem"
      }
    },
  },
  plugins: [],
} satisfies Config;
