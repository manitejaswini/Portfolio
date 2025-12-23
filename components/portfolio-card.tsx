"use client"

import GlassCard3D from "./glass-card-3d"
import Image from "next/image"
import { motion } from "framer-motion"

interface PortfolioCardProps {
  title: string
  description: string
  imageSrc?: string
  href?: string
  glowColor?: "violet" | "ocean" | "emerald" | "rose" | "amber" | "indigo"
  variant?: "default" | "elevated" | "subtle"
}

export default function PortfolioCard({
  title,
  description,
  imageSrc = "/placeholder.jpg",
  href,
  glowColor = "violet",
  variant = "default",
}: PortfolioCardProps) {
  const content = (
    <div className="flex flex-col gap-3">
      <div className="relative w-full aspect-video overflow-hidden rounded-xl">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
      </div>

      <div>
        <h3 className="text-white text-lg font-semibold">{title}</h3>
        <p className="text-white/80 text-sm">{description}</p>
      </div>
    </div>
  )

  return (
    <GlassCard3D variant={variant} glowColor={glowColor}>
      {href ? (
        <motion.a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="block focus:outline-none focus:ring-2 focus:ring-white/40 rounded-xl"
          whileHover={{ y: -2 }}
        >
          {content}
        </motion.a>
      ) : (
        content
      )}
    </GlassCard3D>
  )
}


