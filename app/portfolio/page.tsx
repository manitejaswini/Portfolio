"use client"

import PortfolioCard from "@/components/portfolio-card"
import { styleGuide } from "@/lib/style-guide"

const projects = [
  {
    title: "Interactive Dashboard",
    description: "A data-rich dashboard with animated charts and smooth interactions.",
    imageSrc: "/placeholder.jpg",
    glowColor: "violet" as const,
  },
  {
    title: "E-commerce Experience",
    description: "High-performance storefront with immersive product galleries.",
    imageSrc: "/placeholder.jpg",
    glowColor: "ocean" as const,
  },
  {
    title: "Real-time Collaboration",
    description: "WebSocket-powered app with presence and live cursors.",
    imageSrc: "/placeholder.jpg",
    glowColor: "emerald" as const,
  },
  {
    title: "AI Assistant UI",
    description: "Conversational interface with delightful micro-interactions.",
    imageSrc: "/placeholder.jpg",
    glowColor: "rose" as const,
  },
  {
    title: "3D Product Viewer",
    description: "WebGL-based 3D viewer with annotations and hotspots.",
    imageSrc: "/placeholder.jpg",
    glowColor: "amber" as const,
  },
  {
    title: "Marketing Landing Page",
    description: "Hero animations, parallax, and glass morphism accents.",
    imageSrc: "/placeholder.jpg",
    glowColor: "indigo" as const,
  },
]

export default function PortfolioPage() {
  return (
    <div className="min-h-screen px-6 py-16 md:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-6xl font-semibold text-white tracking-tight">Selected Work</h1>
          <p className="text-white/70 mt-3 max-w-2xl mx-auto">
            Polished interfaces with glassmorphism and subtle 3D depth, guided by a consistent
            style system.
          </p>
        </div>

        <div className={styleGuide.patterns.grid.responsive}>
          {projects.map((p, i) => (
            <PortfolioCard
              key={i}
              title={p.title}
              description={p.description}
              imageSrc={p.imageSrc}
              glowColor={p.glowColor}
              variant={i % 3 === 0 ? "elevated" : i % 3 === 1 ? "default" : "subtle"}
            />
          ))}
        </div>
      </div>
    </div>
  )
}


