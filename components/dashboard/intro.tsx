"use client"

import Link from "next/link"
import { Sparkles, ArrowDownRight } from "lucide-react"

export default function DashboardIntro() {
  return (
    <section aria-label="Intro" className="pt-2 pb-10">
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black/25 backdrop-blur-xl">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-transparent to-emerald-500/10" />
        <div className="relative z-10 p-6 md:p-10">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-white/70">
              <Sparkles className="h-4 w-4 text-violet-200" />
              Portfolio Dashboard
            </div>

            <Link
              href="/"
              className="px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs hover:bg-white/20 hover:text-white transition-all duration-200"
            >
              Back to Home
            </Link>
          </div>

          <div className="mt-8 max-w-4xl">
            <p className="text-white/60 text-xs tracking-[0.22em] uppercase">Tejaswini</p>

            <h1 className="mt-3 text-4xl md:text-7xl font-semibold text-white tracking-tight leading-[1.02]">
              <span className="instrument italic font-medium">Full Stack</span> Developer
            </h1>

            <p className="mt-4 text-white/80 text-sm md:text-base max-w-2xl">
              Full Stack Developer | Computer Science Student | Web3
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href="#about"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs hover:bg-white/15 transition-all"
              >
                About <ArrowDownRight className="h-4 w-4 opacity-70 group-hover:opacity-100" />
              </a>
              <a
                href="#education"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs hover:bg-white/15 transition-all"
              >
                Education <ArrowDownRight className="h-4 w-4 opacity-70 group-hover:opacity-100" />
              </a>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs hover:bg-white/15 transition-all"
              >
                Projects <ArrowDownRight className="h-4 w-4 opacity-70 group-hover:opacity-100" />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black text-xs hover:bg-white/90 transition-all"
              >
                Contact <ArrowDownRight className="h-4 w-4 opacity-70 group-hover:opacity-100" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


