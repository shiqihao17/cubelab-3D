import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./store/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        paper: "#f7f4ef",
        panel: "#fffaf1",
        night: "#111318"
      },
      boxShadow: {
        soft: "0 24px 70px rgba(18, 24, 38, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
