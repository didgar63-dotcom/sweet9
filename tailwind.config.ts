import type { Config } from "tailwindcss";
export default {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}","./src/components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { primary: { 500: "#9f66ff" } } } },
  plugins: [],
} satisfies Config;
