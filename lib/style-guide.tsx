// Tejaswini's Portfolio Style Guide
// A comprehensive design system for consistent component creation

export const styleGuide = {
  // Color System - Matches shader color presets
  colors: {
    primary: {
      violet: "#8b5cf6",
      ocean: "#0ea5e9",
      emerald: "#10b981",
      rose: "#f43f5e",
      amber: "#f59e0b",
      indigo: "#6366f1",
    },
    neutral: {
      black: "#000000",
      white: "#ffffff",
      gray: {
        50: "#f9fafb",
        100: "#f3f4f6",
        200: "#e5e7eb",
        300: "#d1d5db",
        400: "#9ca3af",
        500: "#6b7280",
        600: "#4b5563",
        700: "#374151",
        800: "#1f2937",
        900: "#111827",
      },
    },
    glass: {
      light: "rgba(255, 255, 255, 0.1)",
      medium: "rgba(255, 255, 255, 0.15)",
      heavy: "rgba(255, 255, 255, 0.2)",
      border: "rgba(255, 255, 255, 0.2)",
    },
  },

  // Typography System
  typography: {
    fonts: {
      sans: "var(--font-geist-sans)",
      mono: "var(--font-geist-mono)",
    },
    sizes: {
      xs: "0.75rem", // 12px
      sm: "0.875rem", // 14px
      base: "1rem", // 16px
      lg: "1.125rem", // 18px
      xl: "1.25rem", // 20px
      "2xl": "1.5rem", // 24px
      "3xl": "1.875rem", // 30px
      "4xl": "2.25rem", // 36px
      "5xl": "3rem", // 48px
      "6xl": "3.75rem", // 60px
      "7xl": "4.5rem", // 72px
      "8xl": "6rem", // 96px
      "9xl": "8rem", // 128px
    },
    weights: {
      light: "300",
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
      extrabold: "800",
    },
  },

  // Spacing System (Tailwind-based)
  spacing: {
    xs: "0.5rem", // 8px
    sm: "0.75rem", // 12px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    "2xl": "3rem", // 48px
    "3xl": "4rem", // 64px
    "4xl": "6rem", // 96px
    "5xl": "8rem", // 128px
  },

  // Glass Morphism Components
  glass: {
    // Standard glass card
    card: "bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl",

    // Button variants
    button: {
      primary:
        "bg-white/10 backdrop-blur-md border border-white/20 rounded-full hover:bg-white/20 transition-all duration-200",
      secondary:
        "bg-white/5 backdrop-blur-md border border-white/10 rounded-lg hover:bg-white/15 transition-all duration-200",
    },

    // Input fields
    input:
      "bg-white/5 backdrop-blur-md border border-white/20 rounded-lg focus:border-white/40 focus:bg-white/10 transition-all duration-200",

    // Navigation
    nav: "bg-white/10 backdrop-blur-xl border border-white/20 rounded-full shadow-lg",
  },

  // Animation Presets (Framer Motion)
  animations: {
    // Hover effects
    hover: {
      lift: { y: -5, scale: 1.02 },
      glow: { boxShadow: "0 25px 50px -12px rgba(139, 92, 246, 0.3)" },
      rotate: { rotate: 180 },
    },

    // Entrance animations
    entrance: {
      fadeUp: {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
      },
      scale: {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
      },
    },

    // Transitions
    spring: { type: "spring", stiffness: 400, damping: 17 },
    smooth: { duration: 0.3, ease: "easeInOut" },
  },

  // 3D Effects
  effects3d: {
    card: {
      perspective: "1000px",
      transformStyle: "preserve-3d" as const,
      hover: { rotateX: 5, rotateY: 2 },
    },
  },

  // Component Patterns
  patterns: {
    // Floating elements
    floating: "fixed z-50 backdrop-blur-md border border-white/20 rounded-full",

    // Hero sections
    hero: "min-h-screen flex items-center justify-center text-center",

    // Grid layouts
    grid: {
      responsive: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
      masonry: "columns-1 md:columns-2 lg:columns-3 gap-6",
    },
  },
} as const

// Usage Examples:
/*
// Glass Card Component
<div className={styleGuide.glass.card}>
  <h2 className="text-2xl font-semibold text-white">Title</h2>
  <p className="text-white/80">Description</p>
</div>

// Animated Button
<motion.button
  className={styleGuide.glass.button.primary}
  whileHover={styleGuide.animations.hover.lift}
  transition={styleGuide.animations.spring}
>
  Click me
</motion.button>

// 3D Card with Framer Motion
<motion.div
  className={styleGuide.glass.card}
  style={styleGuide.effects3d.card}
  whileHover={styleGuide.effects3d.card.hover}
>
  Content
</motion.div>
*/
