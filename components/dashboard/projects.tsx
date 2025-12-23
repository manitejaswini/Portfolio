"use client"

import GlassCard3D from "@/components/glass-card-3d"
import { Layers3, Shield, Sparkles, Mic } from "lucide-react"

export default function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 py-10">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-white text-2xl md:text-4xl font-semibold tracking-tight">
            PROJECTS <span className="instrument italic font-medium text-white/90"></span>
          </h2>
        </div>
        <div className="text-white/60 text-xs tracking-wide uppercase">Web3 • AI • Product</div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <GlassCard3D variant="elevated" glowColor="violet">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">01</p>
              <h3 className="mt-2 text-white text-lg font-semibold">Traxc</h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15">
              <Sparkles className="h-5 w-5 text-violet-200" />
            </span>
          </div>
          <p className="mt-3 text-white/80 text-sm leading-relaxed">
            Created a gamified cross-chain staking application integrating fitness and learning.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">Web3</span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Gamified UX
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Cross-chain
            </span>
          </div>
        </GlassCard3D>

        <GlassCard3D variant="elevated" glowColor="ocean">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">02</p>
              <h3 className="mt-2 text-white text-lg font-semibold">TrustMe</h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15">
              <Layers3 className="h-5 w-5 text-sky-200" />
            </span>
          </div>
          <p className="mt-3 text-white/80 text-sm leading-relaxed">
            Developed a Aptos Move Agent platform for seamless cryptocurrency and stock trading with portfolio
            management.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">Aptos</span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Portfolio
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Trading
            </span>
          </div>
        </GlassCard3D>

        <GlassCard3D variant="default" glowColor="emerald">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">03</p>
              <h3 className="mt-2 text-white text-lg font-semibold">Smart India Hackathon</h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15">
              <Mic className="h-5 w-5 text-emerald-200" />
            </span>
          </div>
          <p className="mt-3 text-white/80 text-sm leading-relaxed">
            Developed product to assist blind individuals in detecting road obstacles using sensors and providing voice
            alerts.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Accessibility
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Sensors
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Voice alerts
            </span>
          </div>
        </GlassCard3D>

        <GlassCard3D variant="default" glowColor="amber">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-white/60 text-[11px] tracking-[0.22em] uppercase">04</p>
              <h3 className="mt-2 text-white text-lg font-semibold">ViVault</h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 border border-white/15">
              <Shield className="h-5 w-5 text-amber-200" />
            </span>
          </div>
          <p className="mt-3 text-white/80 text-sm leading-relaxed">
            A DeFi application designed to securely manage and automate, crypto assets through an intuitive,
            non-custodial interface.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">DeFi</span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Non-custodial
            </span>
            <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs">
              Automation
            </span>
          </div>
        </GlassCard3D>
      </div>

      <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}


