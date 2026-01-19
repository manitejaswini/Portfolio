"use client"

import { useCallback, useMemo, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"

type FanCard = {
  title: string
  subtitle: string
  tag: string
  gradient: string
}

const cards: FanCard[] = [
  {
    title: "AI Research",
    subtitle: "Transformer prototypes & model evals",
    tag: "AI / ML",
    gradient: "from-indigo-500/70 via-fuchsia-500/60 to-purple-700/40",
  },
  {
    title: "Product Design",
    subtitle: "Motion-first UI with microinteractions",
    tag: "Design",
    gradient: "from-amber-400/70 via-orange-500/60 to-rose-600/40",
  },
  {
    title: "Full Stack",
    subtitle: "Next.js, tRPC, serverless, edge deploys",
    tag: "Engineering",
    gradient: "from-emerald-400/70 via-teal-500/60 to-cyan-600/40",
  },
  {
    title: "Web3",
    subtitle: "Smart contracts, wallets, zk-friendly UX",
    tag: "Blockchain",
    gradient: "from-sky-400/70 via-indigo-400/60 to-slate-700/40",
  },
  {
    title: "Community",
    subtitle: "Workshops, mentorship, OSS contributions",
    tag: "Impact",
    gradient: "from-pink-400/70 via-rose-500/60 to-red-700/40",
  },
]

export default function FanCarousel() {
  const [active, setActive] = useState(0)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)

  const move = useCallback(
    (delta: number) => setActive((prev) => (prev + delta + cards.length) % cards.length),
    [],
  )

  const positions = useMemo(() => {
    return cards.map((_, index) => {
      let offset = index - active
      const half = Math.floor(cards.length / 2)
      if (offset > half) offset -= cards.length
      if (offset < -half) offset += cards.length
      const abs = Math.abs(offset)

      const translateX = offset * 120
      const rotateY = offset * -18
      const translateZ = -abs * 35
      const scale = offset === 0 ? 1.06 : Math.max(0.86, 1 - abs * 0.06)
      const opacity = offset === 0 ? 1 : Math.max(0.55, 1 - abs * 0.12)
      const zIndex = cards.length - abs

      return { translateX, translateZ, rotateY, scale, opacity, zIndex, offset }
    })
  }, [active])

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return
    const delta = e.changedTouches[0].clientX - touchStartX
    if (Math.abs(delta) > 40) {
      move(delta < 0 ? 1 : -1)
    }
    setTouchStartX(null)
  }

  return (
    <section
      aria-label="Featured highlight cards"
      className="relative isolate py-10"
      style={{ perspective: "1400px" }}
    >
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-white/60 text-[11px] tracking-[0.28em] uppercase">Spotlight</p>
          <h2 className="text-white text-2xl md:text-3xl font-semibold tracking-tight">Signature Work Fan</h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => move(-1)}
            className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-all"
            aria-label="Previous card"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => move(1)}
            className="h-10 w-10 inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 transition-all"
            aria-label="Next card"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className="relative h-[360px] md:h-[420px] select-none"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {cards.map((card, index) => {
            const { translateX, translateZ, rotateY, scale, opacity, zIndex, offset } = positions[index]
            const isCenter = offset === 0

            return (
              <div
                key={card.title}
                className="absolute w-[240px] md:w-[280px] lg:w-[300px]"
                style={{ transformStyle: "preserve-3d", zIndex }}
              >
                <div
                  className="group relative h-[240px] md:h-[260px] overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-[0_25px_60px_-30px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                  style={{
                    transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    transition: "transform 0.55s ease, opacity 0.55s ease",
                    opacity,
                  }}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient}`} />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_45%)] opacity-70" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_80%,rgba(255,255,255,0.16),transparent_50%)]" />

                  <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-[11px] uppercase tracking-[0.26em] text-white/80">{card.tag}</span>
                      <h3 className="text-white text-2xl font-semibold leading-tight">{card.title}</h3>
                      <p className="text-white/80 text-sm leading-relaxed">{card.subtitle}</p>
                    </div>

                    <div className="flex items-center justify-between text-white/80 text-xs">
                      <span className="inline-flex h-8 px-3 items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm">
                        Fan view
                      </span>
                      <span className="opacity-70 group-hover:opacity-100 transition-opacity">Swipe or use arrows</span>
                    </div>
                  </div>

                  <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-white/30 transition-all" />
                  {isCenter && (
                    <div className="absolute inset-0 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] opacity-70" />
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


