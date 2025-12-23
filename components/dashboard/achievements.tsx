"use client"

import GlassCard3D from "@/components/glass-card-3d"
import { Trophy, Flag, Sparkles } from "lucide-react"

const achievements = [
  { title: "ETH Online Hackathon winner", tone: "violet" as const, icon: Trophy },
  { title: "Event Head at National Scheme Service - LICET", tone: "emerald" as const, icon: Flag },
  { title: "Envision Winner - Hackathon by Loyola ICAM College", tone: "ocean" as const, icon: Trophy },
  { title: "NeoCode Winner - Coding Contest by CSE department", tone: "amber" as const, icon: Trophy },
  { title: "Delegate, Model United Nations (MUN) - Church Park School", tone: "rose" as const, icon: Sparkles },
]

export default function AchievementsSection() {
  return (
    <section id="accomplishments" className="scroll-mt-24 py-10">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-white text-2xl md:text-4xl font-semibold tracking-tight">
            ACCOMPLISHMENTS
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 text-white/60 text-xs tracking-wide uppercase">
          <Trophy className="h-4 w-4 text-amber-200" />
          Achievements
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((a) => {
          const Icon = a.icon
          return (
            <GlassCard3D key={a.title} variant="default" glowColor={a.tone}>
              <div className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 border border-white/15">
                  <Icon className="h-5 w-5 text-white/85" />
                </span>
                <div>
                  <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Achievement</p>
                  <p className="mt-2 text-white font-semibold text-sm leading-relaxed">{a.title}</p>
                </div>
              </div>
            </GlassCard3D>
          )
        })}
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}


