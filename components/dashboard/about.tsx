"use client"

import GlassCard3D from "@/components/glass-card-3d"
import { Brain, Palette, Users, Mic } from "lucide-react"

export default function AboutMeSection() {
  return (
    <section id="about" className="scroll-mt-24 py-10">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-white text-2xl md:text-4xl font-semibold tracking-tight">
            ABOUT <span className="instrument italic font-medium text-white/90">ME</span>
          </h2>
        </div>
        <div className="text-white/60 text-xs tracking-wide uppercase">Design × AI × UX</div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <GlassCard3D variant="default" glowColor="indigo">
            <div className="space-y-4 text-white/80 text-sm leading-relaxed">
              <p>
                <span className="text-white font-semibold">I am a Computer Science Engineering student</span> passionate
                about design and artificial intelligence.
              </p>
              <p>
                An enthusiastic learner who focuses on creating intuitive user experiences through AI and data-driven
                solutions. I have strong leadership skills, demonstrated through successful team projects, and
                excellent communication abilities.
              </p>
              <p>
                Outside academics, I am actively involved in extracurricular activities like dance, which helps me stay
                creative and balanced. I am eager to apply my skills in both technical and creative fields to make a
                meaningful impact.
              </p>
            </div>
          </GlassCard3D>
        </div>

        <div className="lg:col-span-4">
          <GlassCard3D variant="subtle" glowColor="emerald">
            <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Highlights</p>
            <ul className="mt-4 space-y-3 text-white/80 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/15">
                  <Brain className="h-4 w-4 text-violet-200" />
                </span>
                <span>
                  <span className="text-white font-semibold">AI + data-driven</span> solutions
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/15">
                  <Palette className="h-4 w-4 text-rose-200" />
                </span>
                <span>
                  <span className="text-white font-semibold">UI/UX</span> focused design
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/15">
                  <Users className="h-4 w-4 text-emerald-200" />
                </span>
                <span>
                  <span className="text-white font-semibold">Leadership</span> in team projects
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 border border-white/15">
                  <Mic className="h-4 w-4 text-sky-200" />
                </span>
                <span>
                  <span className="text-white font-semibold">Communication</span> + public speaking
                </span>
              </li>
            </ul>
          </GlassCard3D>
        </div>
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}


