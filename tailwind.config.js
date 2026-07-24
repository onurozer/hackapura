/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        pressStart: ["var(--font-press-start)"],
        sourceCodePro: ["var(--font-source-code-pro)"],
      },
      keyframes: {
        "pulse-border": {
          "50%": {
            borderColor: "rgba(220, 38, 38, 0.65)",
            boxShadow: "0 0 10px rgba(239, 68, 68, 0.25)",
          },
        },
      },
      animation: {
        "pulse-border": "pulse-border 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};
