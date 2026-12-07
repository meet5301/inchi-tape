import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        tape: "#F5C518",
        ink: "#20211E",
        paper: "#F8F7F2",
        sand: "#EDE9DF",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(32,33,30,.08)",
        card: "0 10px 30px rgba(32,33,30,.06)",
      },
    },
  },
  plugins: [],
};

export default config;
