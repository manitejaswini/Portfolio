"use client"

import FloatingDock from "@/components/floating-dock"
import HeroContent from "@/components/hero-content"
import ShaderBackground from "@/components/shader-background"

export default function ShaderShowcase() {
  return (
    <ShaderBackground>
      <HeroContent />
      <FloatingDock />
    </ShaderBackground>
  )
}
