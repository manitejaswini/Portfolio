"use client"

import { useCallback, useMemo, useState } from "react"
import type { ReactNode } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

type ArcDeckProps = {
  items: ReactNode[]
  title?: string
  eyebrow?: string
}

export default function ArcDeck({ items, title = "Sections", eyebrow = "Explore" }: ArcDeckProps) {
  const [active, setActive] = useState(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  const move = useCallback(
    (delta: number) => setActive((prev) => (prev + delta + items.length) % items.length),
    [items.length],
  )

  const positions = useMemo(() => {
    const half = Math.floor(items.length / 2)
    return items.map((_, index) => {
      let offset = index - active
      if (offset > half) offset -= items.length
      if (offset < -half) offset += items.length
      const abs = Math.abs(offset)

      const translateX = offset * 120
      const rotateY = offset * -18
      const translateZ = -abs * 35
      const scale = offset === 0 ? 1.06 : Math.max(0.86, 1 - abs * 0.06)
      const opacity = offset === 0 ? 1 : Math.max(0.55, 1 - abs * 0.12)
      const zIndex = items.length - abs

      return { translateX, translateZ, rotateY, scale, opacity, zIndex, isCenter: offset === 0 }
    })
  }, [active, items.length])

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => setTouchStartX(e.touches[0].clientX)
  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return
    const delta = e.changedTouches[0].clientX - touchStartX
    if (Math.abs(delta) > 40) move(delta < 0 ? 1 : -1)
    setTouchStartX(null)
  }

  return (
    <section
      aria-label="Arc deck"
      className="relative isolate py-10"
      style={{ perspective: "1400px" }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-white/60 text-[11px] tracking-[0.28em] uppercase">{eyebrow}</p>
          <h2 className="text-white text-2xl md:text-3xl font-semibold tracking-tight">{title}</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => move(-1)}
            className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-all"
            aria-label="Previous"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => move(1)}
            className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-all"
            aria-label="Next"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="relative h-[520px] md:h-[560px] select-none">
        <div className="absolute inset-0 flex items-center justify-center">
          {items.map((item, index) => {
            const { translateX, translateZ, rotateY, scale, opacity, zIndex, isCenter } = positions[index]
            return (
              <div
                key={index}
                className="absolute w-[90%] max-w-3xl"
                style={{ transformStyle: "preserve-3d", zIndex }}
              >
                <div
                  className="relative overflow-hidden rounded-3xl border border-white/12 bg-white/5 backdrop-blur-2xl shadow-[0_25px_60px_-30px_rgba(0,0,0,0.8)]"
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    transition: "transform 0.55s ease, opacity 0.55s ease",
                    opacity,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/4 via-white/0 to-white/5" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_40%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.06),transparent_45%)]" />
                  <div className="relative z-10 p-6 md:p-8">{item}</div>
                  <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10" />
                  {isCenter && (
                    <div className="absolute inset-0 rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] opacity-80" />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


