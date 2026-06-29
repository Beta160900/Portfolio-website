import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', "monospace"],
        vt: ["VT323", "monospace"],
      },
      colors: {
        rpg: {
          bg: "#0d0d1a",
          panel: "#1a1a2e",
          border: "#e8e8e8",
          accent: "#ffd700",
          green: "#00e676",
          red: "#ff5252",
          blue: "#448aff",
          purple: "#e040fb",
          grass: "#4a7c3f",
          "grass-dark": "#2d5a27",
          path: "#c4a65c",
          water: "#3a6fd8",
          tree: "#2d6b2d",
          mountain: "#7a6548",
        },
      },
      animation: {
        "idle-bounce": "idleBounce 1.2s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "spin-slow": "spin 8s linear infinite",
        flicker: "flicker 3s ease-in-out infinite",
      },
      keyframes: {
        idleBounce: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-4px)" },
        },
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { transform: "translateY(16px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        flicker: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
          "75%": { opacity: "0.95" },
        },
      },
      boxShadow: {
        pixel: "4px 4px 0 0 #000",
        "pixel-lg": "6px 6px 0 0 #000",
        "pixel-inset": "inset 4px 4px 0 0 rgba(255,255,255,0.2)",
        glow: "0 0 16px 4px rgba(255,215,0,0.4)",
        "glow-blue": "0 0 16px 4px rgba(68,138,255,0.5)",
        "glow-green": "0 0 16px 4px rgba(0,230,118,0.4)",
      },
    },
  },
  plugins: [],
};

export default config;
