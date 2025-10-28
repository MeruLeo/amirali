import { heroui } from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sfLight: ["var(--font-sf-light)"],
        sfMed: ["var(--font-sf-medium)"],
        sfBold: ["var(--font-sf-bold)"],
      },
    },
  },
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            background: "#F9FAFB",
            foreground: "#111827",
            thired: "#161616",
            primary: {
              DEFAULT: "#10B981",
              foreground: "#FFFFFF",
            },
            secondary: {
              DEFAULT: "#4B5563",
              foreground: "#FFFFFF",
            },
            border: "#E5E7EB",
            accent: {
              DEFAULT: "#10B981",
              hover: "#059669",
            },
          },
        },
        dark: {
          colors: {
            background: "#121212",
            foreground: "#F9FAFB",
            thired: "#161616",
            primary: {
              DEFAULT: "#10B981",
              foreground: "#121212",
            },
            secondary: {
              DEFAULT: "#9CA3AF",
              foreground: "#121212",
            },
            border: "#2D333B",
            accent: {
              DEFAULT: "#34D399",
              hover: "#10B981",
            },
          },
        },
      },
    }),
  ],
};

module.exports = config;
