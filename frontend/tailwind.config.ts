import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        income: "#22c55e",
        expense: "#ef4444",
      },
    },
  },
  plugins: [],
};

export default config;
