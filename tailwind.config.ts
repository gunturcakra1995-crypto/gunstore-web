import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: { extend: { colors: { obsidian: { 950: "#060608", 900: "#0A0A0F", 800: "#121218", 700: "#1C1C26" }, champagne: { DEFAULT: "#D4AF7A", light: "#E8C47C", dark: "#A67C3D" }, accent: { purple: "#7C6CFF", blue: "#5B8CFF" } }, fontFamily: { display: ["Sora", "sans-serif"], body: ["Inter", "sans-serif"] } } },
  plugins: []
};
export default config;
