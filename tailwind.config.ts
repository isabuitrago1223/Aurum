import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#d18eb1",
        "deep-plum": "#4a2c40",
        lilac: "#b19cd9",
        "soft-pink": "#fce4ec",
        "soft-lavender": "#f3e5f5",
        "background-light": "#fffafb",
      },
      fontFamily: {
        display: ["Newsreader", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;