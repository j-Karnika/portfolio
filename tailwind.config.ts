import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f3efe4",
        parchment: "#ebe4d3",
        cream: "#fbf9f1",
        ink: "#111611",
        soot: "#1e241f",
        moss: "#2d5647",
        pine: "#132f27",
        copper: "#bd5f3d",
        clay: "#d99b73",
        sand: "#c9bda5",
        line: "#d4ccba",
        muted: "#6f7169",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.065em",
        editorial: "-0.04em",
      },
      boxShadow: {
        frame: "0 22px 70px rgba(17, 22, 17, 0.13)",
        lift: "0 14px 35px rgba(17, 22, 17, 0.12)",
      },
      backgroundImage: {
        "editorial-lines": "linear-gradient(to right, rgba(17,22,17,0.055) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
