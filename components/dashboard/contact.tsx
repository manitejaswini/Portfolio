"use client"

import GlassCard3D from "@/components/glass-card-3d"
import { Phone, Mail, Github, ArrowUpRight, Linkedin } from "lucide-react"

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-10 pb-20">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-white text-2xl md:text-4xl font-semibold tracking-tight">
            LET’S <span className="instrument italic font-medium text-white/90">CONNECT</span>
          </h2>
        </div>
        <div className="text-white/60 text-xs tracking-wide uppercase">Open to collaborations</div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 items-start">
        <GlassCard3D variant="elevated" glowColor="emerald">
          <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">Reach out</p>
          <div className="mt-4 space-y-3">
              <a
                className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 hover:bg-white/10 transition-colors"
                href="tel:+919176061296"
              >
                <span className="flex items-center gap-3 text-white/90 text-sm">
                  <Phone className="h-4 w-4 text-emerald-200" />
                  +91 9176061296
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/70" />
              </a>

              <a
                className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 hover:bg-white/10 transition-colors"
                href="mailto:tejaswini.27csb@licet.ac.in"
              >
                <span className="flex items-center gap-3 text-white/90 text-sm">
                  <Mail className="h-4 w-4 text-violet-200" />
                  tejaswini.27csb@licet.ac.in
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/70" />
              </a>

              <a
                className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 hover:bg-white/10 transition-colors"
                href="https://github.com/manitejaswini"
                target="_blank"
                rel="noreferrer"
              >
                <span className="flex items-center gap-3 text-white/90 text-sm">
                  <Github className="h-4 w-4 text-white/80" />
                  github.com/manitejaswini
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/70" />
              </a>
              <a
                className="flex items-center justify-between gap-4 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 hover:bg-white/10 transition-colors"
                href="https://www.linkedin.com/in/tejaswini-mani-0427a2352/"
                target="_blank"
                rel="noreferrer"
              >
                <span className="flex items-center gap-3 text-white/90 text-sm">
                  <Linkedin className="h-4 w-4 text-sky-200" />
                  Linkedin
                </span>
                <ArrowUpRight className="h-4 w-4 text-white/70" />
              </a>
            </div>
        </GlassCard3D>
      </div>
    </section>
  )
}


