"use client"

import FrameCard from "@/components/dashboard/frame-card"
import { Award, Database, PenTool, ShieldCheck } from "lucide-react"

export default function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-24 py-10">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-white text-2xl md:text-4xl font-semibold tracking-tight">
          Courses & Certifications<span className="instrument italic font-medium text-white/90"></span>
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 text-white/60 text-xs tracking-wide uppercase">
          <Award className="h-4 w-4 text-amber-200" />
          
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <FrameCard>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Oracle</p>
              <h3 className="mt-2 text-white font-semibold text-base">Fundamentals of Java</h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15">
              <Award className="h-5 w-5 text-amber-200" />
            </span>
          </div>
        </FrameCard>

        <FrameCard>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Oracle</p>
              <h3 className="mt-2 text-white font-semibold text-base">Database Management Systems</h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15">
              <Database className="h-5 w-5 text-sky-200" />
            </span>
          </div>
        </FrameCard>

        <FrameCard>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Udemy</p>
              <h3 className="mt-2 text-white font-semibold text-base">Figma</h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15">
              <PenTool className="h-5 w-5 text-rose-200" />
            </span>
          </div>
        </FrameCard>

        <FrameCard>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">IBM SkillsBuild</p>
              <h3 className="mt-2 text-white font-semibold text-base">Cybersecurity Fundamentals</h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15">
              <ShieldCheck className="h-5 w-5 text-emerald-200" />
            </span>
          </div>
        </FrameCard>
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}


