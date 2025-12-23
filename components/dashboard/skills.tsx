"use client"

import GlassCard3D from "@/components/glass-card-3d"
import { Mic, Users, Palette, Sparkles, Database } from "lucide-react"

const skillChips = [
  { label: "Presentations and public speaking", icon: Mic, tone: "ocean" as const },
  { label: "Teamwork and flexibility", icon: Users, tone: "emerald" as const },
  { label: "UI/UX designing", icon: Palette, tone: "rose" as const },
  { label: "Leadership capability", icon: Sparkles, tone: "violet" as const },
  { label: "Classical Dancer", icon: Sparkles, tone: "amber" as const },
  { label: "Fashion Designing", icon: Palette, tone: "indigo" as const },
]

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 py-10">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-white text-2xl md:text-4xl font-semibold tracking-tight">
            CORE <span className="instrument italic font-medium text-white/90">SKILLS</span>
          </h2>
        </div>
        <div className="text-white/60 text-xs tracking-wide uppercase">Soft skills + Creative + Technical</div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <GlassCard3D variant="default" glowColor="indigo">
            <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Skill Stack</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {skillChips.map((s) => {
                const Icon = s.icon
                return (
                  <span
                    key={s.label}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/85 text-xs"
                  >
                    <Icon className="h-4 w-4 text-white/75" />
                    {s.label}
                  </span>
                )
              })}
            </div>
          </GlassCard3D>
        </div>

        <div className="lg:col-span-4">
          <GlassCard3D variant="subtle" glowColor="ocean">
            <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Databases</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/15">
                  <Database className="h-4 w-4 text-sky-200" />
                </span>
                <p className="text-white/85 text-sm leading-relaxed">
                  Supabase, Oracle, Firebase, etc
                </p>
              </div>
            </div>
          </GlassCard3D>
        </div>
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}


