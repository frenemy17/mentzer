import type { Config } from "tailwindcss";
import 'next/image';

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        mono: ["var(--font-mono)", "monospace"],
        display: ["var(--font-display)", "cursive"],
      },
      colors: {
        border: "var(--border)",
        border2: "var(--border2)",
        background: "var(--bg)",
        surface: "var(--surface)",
        surface2: "var(--surface2)",
        accent: "var(--accent)",
        muted: "var(--muted)",
        dim: "var(--dim)",
      },
    },
  },
  plugins: [],
};
export default config;