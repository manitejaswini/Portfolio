"use client"

import GlassCard3D from "./glass-card-3d"
import { motion } from "framer-motion"
import { styleGuide } from "@/lib/style-guide"

// Example component showing how to use the style guide and 3D cards
export default function ExampleUsage() {
  return (
    <div className="p-8 space-y-8">
      {/* Example 3D Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <GlassCard3D variant="default" glowColor="violet">
          <h3 className="text-xl font-semibold text-white mb-2">Project 1</h3>
          <p className="text-white/80 text-sm">A beautiful web application with modern design.</p>
        </GlassCard3D>

        <GlassCard3D variant="elevated" glowColor="ocean">
          <h3 className="text-xl font-semibold text-white mb-2">Project 2</h3>
          <p className="text-white/80 text-sm">Mobile-first responsive design with animations.</p>
        </GlassCard3D>

        <GlassCard3D variant="subtle" glowColor="emerald">
          <h3 className="text-xl font-semibold text-white mb-2">Project 3</h3>
          <p className="text-white/80 text-sm">Full-stack application with real-time features.</p>
        </GlassCard3D>
      </div>

      {/* Example using style guide directly */}
      <motion.div
        className={styleGuide.glass.card}
        style={styleGuide.effects3d.card}
        initial={styleGuide.animations.entrance.fadeUp.initial}
        animate={styleGuide.animations.entrance.fadeUp.animate}
        whileHover={styleGuide.effects3d.card.hover}
        transition={styleGuide.animations.spring}
      >
        <h2 className="text-2xl font-semibold text-white mb-4">Style Guide Example</h2>
        <p className="text-white/80">This card uses the style guide patterns directly.</p>
      </motion.div>
    </div>
  )
}
