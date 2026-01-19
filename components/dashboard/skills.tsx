"use client"

import FrameCard from "@/components/dashboard/frame-card"
import { Database } from "lucide-react"

const skillChips = [
  {
    label: "React",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg",
    color: "#61DAFB",
  },
  {
    label: "Next.js",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg",
    color: "#000000",
  },
  {
    label: "TypeScript",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg",
    color: "#3178C6",
  },
  {
    label: "Python",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg",
    color: "#3776AB",
  },
  {
    label: "Java",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg",
    color: "#ED8B00",
  },
  {
    label: "Node.js",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg",
    color: "#339933",
  },
  {
    label: "Web3",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/ethereum/ethereum-original.svg",
    color: "#627EEA",
  },
  {
    label: "AI/ML",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/tensorflow/tensorflow-original.svg",
    color: "#FF6F00",
  },
  {
    label: "HTML/CSS",
    logo: "https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg",
    color: "#E34F26",
  },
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
          <FrameCard>
            <div className="relative">
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_15%_20%,rgba(99,102,241,0.18),transparent_32%),radial-gradient(circle_at_80%_10%,rgba(16,185,129,0.16),transparent_28%),radial-gradient(circle_at_60%_85%,rgba(244,114,182,0.16),transparent_32%)] opacity-90" />
              <div className="relative">
                <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Skill Stack</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {skillChips.map((s) => {
                    return (
                      <span
                        key={s.label}
                        className="group inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white/85 text-xs hover:bg-white/15 hover:border-white/25 transition-all duration-200"
                      >
                        <img
                          src={s.logo}
                          alt={s.label}
                          width={24}
                          height={24}
                          loading="lazy"
                          crossOrigin="anonymous"
                          onError={(e) => {
                            // Fallback to colored background if image fails
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.style.backgroundColor = s.color + '20';
                              parent.style.borderColor = s.color + '40';
                            }
                          }}
                          className="h-6 w-6 object-contain opacity-100 group-hover:scale-110 transition-all duration-200 flex-shrink-0"
                          style={{ minWidth: '24px', minHeight: '24px' }}
                        />
                        <span className="font-medium">{s.label}</span>
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          </FrameCard>
        </div>

        <div className="lg:col-span-4">
          <FrameCard>
            <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Databases</p>
            <div className="mt-4 space-y-3">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 border border-white/15">
                  <Database className="h-4 w-4 text-sky-200" />
                </span>
                <p className="text-white/85 text-sm leading-relaxed">
                  Supabase, Oracle, Firebase, MySQL etc
                </p>
              </div>
            </div>
          </FrameCard>
        </div>
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}


