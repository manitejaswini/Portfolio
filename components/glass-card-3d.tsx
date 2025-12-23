"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface GlassCard3DProps {
  children: ReactNode
  className?: string
  variant?: "default" | "elevated" | "subtle"
  glowColor?: "violet" | "ocean" | "emerald" | "rose" | "amber" | "indigo"
}

const glowColors = {
  violet: "rgba(139, 92, 246, 0.3)",
  ocean: "rgba(14, 165, 233, 0.3)",
  emerald: "rgba(16, 185, 129, 0.3)",
  rose: "rgba(244, 63, 94, 0.3)",
  amber: "rgba(245, 158, 11, 0.3)",
  indigo: "rgba(99, 102, 241, 0.3)",
}

export default function GlassCard3D({
  children,
  className = "",
  variant = "default",
  glowColor = "violet",
}: GlassCard3DProps) {
  const baseClasses = "relative backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden"

  const variantClasses = {
    default: "bg-white/10 shadow-2xl",
    elevated: "bg-white/15 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]",
    subtle: "bg-white/5 shadow-lg",
  }

  return (
    <motion.div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      initial={{ opacity: 0, y: 20, rotateX: 10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      whileHover={{
        y: -5,
        rotateX: 5,
        rotateY: 2,
        scale: 1.02,
        boxShadow: `0 25px 50px -12px ${glowColors[glowColor]}, 0 0 0 1px rgba(255,255,255,0.1)`,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        duration: 0.3,
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: "1000px",
      }}
    >
      {/* Glass reflection effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-50" />

      {/* Subtle border glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/10 via-transparent to-white/10 p-[1px]">
        <div className="w-full h-full rounded-2xl bg-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6">{children}</div>
    </motion.div>
  )
}
