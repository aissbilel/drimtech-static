import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        // Design System Colors
        rouge: {
          DEFAULT: "#E63946",
          50: "#FCE8EA",
          100: "#F9D1D5",
          200: "#F3A3AB",
          300: "#ED7581",
          400: "#E74757",
          500: "#E63946",
          600: "#C7202E",
          700: "#951823",
          800: "#631017",
          900: "#31080C",
        },
        blanc: {
          DEFAULT: "#F1FAEE",
          casse: "#F1FAEE",
        },
        bleu: {
          clair: "#A8DADC",
          DEFAULT: "#457B9D",
          nuit: "#1D3557",
          50: "#E8F4F8",
          100: "#D1E9F1",
          200: "#A3D3E3",
          300: "#75BDD5",
          400: "#5A9DB8",
          500: "#457B9D",
          600: "#376280",
          700: "#294A60",
          800: "#1C3140",
          900: "#1D3557",
        },
        primary: {
          DEFAULT: "#1D3557",
          foreground: "#F1FAEE",
        },
        secondary: {
          DEFAULT: "#457B9D",
          foreground: "#F1FAEE",
        },
        accent: {
          DEFAULT: "#E63946",
          foreground: "#F1FAEE",
        },
        muted: {
          DEFAULT: "#A8DADC",
          foreground: "#1D3557",
        },
        destructive: {
          DEFAULT: "#E63946",
          foreground: "#F1FAEE",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
      },
      fontFamily: {
        poppins: ["var(--font-poppins)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-poppins)", "sans-serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
