"use client"

import type React from "react"
import { useEffect, useRef, useState, useCallback } from "react"
import { MeshGradient } from "@paper-design/shaders-react"
import { Palette, Zap } from "lucide-react"
import { motion } from "framer-motion"

interface ShaderBackgroundProps {
  children: React.ReactNode
}

const colorPresets = [
  { name: "Violet", colors: ["#000000", "#8b5cf6", "#ffffff", "#1e1b4b"] },
  { name: "Ocean", colors: ["#000000", "#0ea5e9", "#ffffff", "#0c4a6e"] },
  { name: "Emerald", colors: ["#000000", "#10b981", "#ffffff", "#064e3b"] },
  { name: "Rose", colors: ["#000000", "#f43f5e", "#ffffff", "#881337"] },
  { name: "Amber", colors: ["#000000", "#f59e0b", "#ffffff", "#92400e"] },
  { name: "Indigo", colors: ["#000000", "#6366f1", "#ffffff", "#312e81"] },
]

export default function ShaderBackground({ children }: ShaderBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isActive, setIsActive] = useState(false)
  const [currentColorIndex, setCurrentColorIndex] = useState(0)
  const [animationSpeed, setAnimationSpeed] = useState(0.1)
  const [isSpeedBoostActive, setIsSpeedBoostActive] = useState(false)
  const speedIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const cycleColors = useCallback(() => {
    setCurrentColorIndex((prev) => (prev + 1) % colorPresets.length)
  }, [])

  const handleSpeedBoostStart = useCallback(() => {
    setIsSpeedBoostActive(true)
    speedIntervalRef.current = setInterval(() => {
      setAnimationSpeed((prev) => Math.min(prev + 0.05, 1.0))
    }, 50)
  }, [])

  const handleSpeedBoostEnd = useCallback(() => {
    setIsSpeedBoostActive(false)
    if (speedIntervalRef.current) {
      clearInterval(speedIntervalRef.current)
      speedIntervalRef.current = null
    }
    // Gradually return to normal speed
    const resetSpeed = () => {
      setAnimationSpeed((prev) => {
        const newSpeed = Math.max(prev - 0.1, 0.1)
        if (newSpeed > 0.1) {
          setTimeout(resetSpeed, 100)
        }
        return newSpeed
      })
    }
    resetSpeed()
  }, [])

  useEffect(() => {
    const handleMouseEnter = () => setIsActive(true)
    const handleMouseLeave = () => setIsActive(false)

    const container = containerRef.current
    if (container) {
      container.addEventListener("mouseenter", handleMouseEnter)
      container.addEventListener("mouseleave", handleMouseLeave)
    }

    return () => {
      if (container) {
        container.removeEventListener("mouseenter", handleMouseEnter)
        container.removeEventListener("mouseleave", handleMouseLeave)
      }
      if (speedIntervalRef.current) {
        clearInterval(speedIntervalRef.current)
      }
    }
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-black relative overflow-hidden">
      <MeshGradient
        className="absolute inset-0 w-full h-full"
        colors={colorPresets[currentColorIndex].colors}
        speed={animationSpeed}
      />

      <motion.button
        onClick={cycleColors}
        className="fixed top-6 left-6 z-50 bg-white/10 backdrop-blur-md border border-white/20 rounded-full p-3 group"
        title={`Current: ${colorPresets[currentColorIndex].name}`}
        whileHover={{
          scale: 1.1,
          backgroundColor: "rgba(255, 255, 255, 0.2)",
          borderColor: "rgba(255, 255, 255, 0.4)",
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }}>
          <Palette className="w-5 h-5 text-white" />
        </motion.div>
      </motion.button>

      <motion.button
        onMouseDown={handleSpeedBoostStart}
        onMouseUp={handleSpeedBoostEnd}
        onMouseLeave={handleSpeedBoostEnd}
        onTouchStart={handleSpeedBoostStart}
        onTouchEnd={handleSpeedBoostEnd}
        className={`fixed top-6 right-6 z-50 backdrop-blur-md border rounded-full p-3 group ${
          isSpeedBoostActive ? "bg-yellow-500/30 border-yellow-400/50" : "bg-white/10 border-white/20"
        }`}
        title="Hold to boost animation speed"
        whileHover={{
          scale: 1.1,
          backgroundColor: isSpeedBoostActive ? "rgba(234, 179, 8, 0.4)" : "rgba(255, 255, 255, 0.2)",
        }}
        whileTap={{ scale: 0.95 }}
        animate={{
          scale: isSpeedBoostActive ? 1.1 : 1,
          boxShadow: isSpeedBoostActive ? "0 0 20px rgba(234, 179, 8, 0.5)" : "0 0 0px rgba(234, 179, 8, 0)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
      >
        <motion.div
          animate={{
            rotate: isSpeedBoostActive ? [0, 15, -15, 0] : 0,
            scale: isSpeedBoostActive ? 1.2 : 1,
          }}
          transition={{
            rotate: { repeat: isSpeedBoostActive ? Number.POSITIVE_INFINITY : 0, duration: 0.2 },
            scale: { duration: 0.2 },
          }}
        >
          <Zap className={`w-5 h-5 ${isSpeedBoostActive ? "text-yellow-300" : "text-white"}`} />
        </motion.div>
      </motion.button>

      {children}
    </div>
  )
}
