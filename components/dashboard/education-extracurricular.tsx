"use client"

import GlassCard3D from "@/components/glass-card-3d"
import { GraduationCap, MapPin, Star } from "lucide-react"

function TimelineDot({ color }: { color: "violet" | "emerald" }) {
  return (
    <span
      className={`mt-1.5 inline-flex h-3 w-3 rounded-full ${
        color === "violet" ? "bg-violet-300" : "bg-emerald-300"
      } shadow-[0_0_0_4px_rgba(255,255,255,0.06)]`}
    />
  )
}

export default function EducationAndExtraCurricularSection() {
  return (
    <section id="education" className="scroll-mt-24 py-10">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-white text-2xl md:text-4xl font-semibold tracking-tight">
            EDUCATION <span className="text-white/50"></span>{" "}
            <span className="instrument italic font-medium text-white/90"> and EXTRA CURRICULAR</span>
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 text-white/60 text-xs tracking-wide uppercase">
          <GraduationCap className="h-4 w-4 text-violet-200" />
          Timeline
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <div className="relative pl-6">
            <div className="absolute left-1.5 top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />

            <div className="space-y-6">
              <div className="relative">
                <div className="absolute -left-1.5 top-0.5">
                  <TimelineDot color="violet" />
                </div>
                <GlassCard3D variant="default" glowColor="violet">
                  <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">School</p>
                  <p className="mt-2 text-white font-semibold text-sm md:text-base">
                    SACRED HEART MATRICULATION HIGHER SECONDARY SCHOOL
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 text-white/70 text-xs">
                    <MapPin className="h-4 w-4 text-white/60" />
                    CHURCH PARK, CHENNAI
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
                      HSE (83%)
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
                      SSLC (100% pass)
                    </span>
                  </div>
                </GlassCard3D>
              </div>

              <div className="relative">
                <div className="absolute -left-1.5 top-0.5">
                  <TimelineDot color="emerald" />
                </div>
                <GlassCard3D variant="default" glowColor="emerald">
                  <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">College</p>
                  <p className="mt-2 text-white font-semibold text-sm md:text-base">
                    LOYOLA ICAM COLLEGE OF ENGINEERING AND TECHNOLOGY, CHENNAI
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
                      8.3 CGPA
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
                      Expected 2027
                    </span>
                  </div>
                </GlassCard3D>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <GlassCard3D variant="subtle" glowColor="rose">
            <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Extra Curricular</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Classical Dancer", "Fashion Designing", "Public Speaker", "Organizing Events"].map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-white/85 text-xs"
                >
                  <Star className="h-3.5 w-3.5 text-amber-200" />
                  {item}
                </span>
              ))}
            </div>
          </GlassCard3D>
        </div>
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}


