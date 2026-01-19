"use client"

import { motion } from "framer-motion"

// Decorative, non-interactive ambient elements that sit at the edges of the dashboard.
// They use pointer-events-none so they never block content interactions.
export default function EdgeOrnaments() {
  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* Corner glow blobs */}
      <motion.div
        className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-indigo-500/35 via-fuchsia-400/25 to-transparent blur-3xl"
        animate={{ scale: [1, 1.05, 0.95, 1], rotate: [0, 3, -2, 0] }}
        transition={{ duration: 14, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-gradient-to-br from-emerald-400/30 via-cyan-400/25 to-transparent blur-3xl"
        animate={{ scale: [1, 0.95, 1.05, 1], rotate: [0, -3, 2, 0] }}
        transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      {/* Edge ribbons */}
      <motion.div
        className="absolute top-10 left-0 h-24 w-56 bg-gradient-to-r from-white/8 via-violet-400/10 to-transparent blur-lg"
        animate={{ x: [-10, 10, -6], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-14 right-0 h-24 w-56 bg-gradient-to-l from-white/8 via-sky-300/10 to-transparent blur-lg"
        animate={{ x: [10, -10, 6], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 11, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />

      {/* Soft grid points on sides */}
      <div className="absolute inset-y-10 left-4 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
      <div className="absolute inset-y-16 right-4 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
    </div>
  )
}


