/**
 * CGWB Groundwater PS — Locked Design System & Color Tokens
 * Theme Name: Indian Farm & Water Stewardship Palette
 */

export const THEME_TOKENS = {
  name: "Indian Farm & Water Stewardship",
  description: "A calm, earthy, high-contrast palette inspired by Indian agricultural landscapes, fertile soil, and groundwater.",
  
  // 1. Backgrounds & Surfaces
  canvas: {
    bg: "#fcfaf6",            // Main warm cream off-white background
    card: "#ffffff",          // Clean white surface for cards
    sand: "#f3ede2",          // Soft muted sand for banner sections
    clay: "#ede3d4",          // Muted clay for light badges & dividers
  },

  // 2. Typography & Linework
  typography: {
    text: "#2e1f10",          // Deep earthy soil-brown for headings & primary text (WCAG AAA)
    textMuted: "#63503e",     // Muted warm brown for supporting text & subtitles
    border: "#e5dcce",        // Subtle warm border
    borderDark: "#d8c8af",    // High-contrast container borders
  },

  // 3. Leaf Green (Primary Brand & Farming Actions)
  leafGreen: {
    primary: "#2d7a46",       // Main CTA button & emblem accent
    hover: "#236338",         // Dark green hover state
    lightBg: "#eaf5ee",       // Soft green pill badge & icon background
    border: "#98cfa7",        // Delicate green border
  },

  // 4. Deep Water Blue (Groundwater Information & Telemetry)
  waterBlue: {
    primary: "#1b5e91",       // Search action & groundwater level indicator
    hover: "#154c79",         // Deep navy-blue hover state
    lightBg: "#e9f2f8",       // Soft water blue badge background
    border: "#91c4e6",        // Water accent border
  },

  // 5. Plain Language Status Indicators
  status: {
    good: {
      label: "Good — Water level is stable",
      badgeBg: "#2d7a46",
      cardBg: "#eaf5ee",
      border: "#98cfa7",
      text: "#236338",
    },
    watch: {
      label: "Watch — Use water carefully",
      badgeBg: "#b87009",
      cardBg: "#fef6e9",
      border: "#f3cc8a",
      text: "#b87009",
    },
    low: {
      label: "Low — Plan irrigation carefully",
      badgeBg: "#b3261e",
      cardBg: "#fdf0ef",
      border: "#f3a5a0",
      text: "#b3261e",
    },
  },
};
