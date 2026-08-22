/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: {
        "2xl": "1200px",
      },
    },
    extend: {
      colors: {
        // Farmer-First Warm Earth & Leaf Palette
        farm: {
          bg: "#fcfaf6",           // Warm cream / off-white background
          card: "#ffffff",
          sand: "#f3ede2",         // Muted clay / sand tones
          sandDark: "#d8c8af",     // Sand border / divider
          clay: "#ede3d4",         // Clay accent
          text: "#2e1f10",         // Earthy dark brown text
          textMuted: "#63503e",    // Muted brown text
          leaf: "#2d7a46",         // Leaf green main accent
          leafDark: "#236338",     // Dark green hover
          leafLight: "#eaf5ee",    // Soft leaf green background
          leafBorder: "#98cfa7",   // Green border
          water: "#1b5e91",        // Deep water blue
          waterDark: "#154c79",    // Deep blue hover
          waterLight: "#e9f2f8",   // Soft blue background
          waterBorder: "#91c4e6",  // Blue border
          amber: "#b87009",        // Earthy amber (Watch)
          amberLight: "#fef6e9",
          amberBorder: "#f3cc8a",
          red: "#b3261e",          // Earthy red (Low water)
          redLight: "#fdf0ef",
          redBorder: "#f3a5a0",
        },
        border: "#e5dcce",
        input: "#d8c8af",
        ring: "#2d7a46",
        background: "#fcfaf6",
        foreground: "#2e1f10",
        primary: {
          DEFAULT: "#2d7a46",
          foreground: "#ffffff",
          hover: "#236338",
        },
        secondary: {
          DEFAULT: "#ede3d4",
          foreground: "#2e1f10",
        },
        muted: {
          DEFAULT: "#f3ede2",
          foreground: "#63503e",
        },
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
        full: "9999px",
      },
      fontSize: {
        base: ["1.125rem", { lineHeight: "1.75rem" }], // 18px body font
        lg: ["1.25rem", { lineHeight: "1.875rem" }],   // 20px
        xl: ["1.375rem", { lineHeight: "1.875rem" }],  // 22px
        "2xl": ["1.625rem", { lineHeight: "2.125rem" }],// 26px
        "3xl": ["2rem", { lineHeight: "2.375rem" }],    // 32px
        "4xl": ["2.5rem", { lineHeight: "2.875rem" }],  // 40px
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
}
