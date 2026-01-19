"use client"

import type { ReactNode } from "react"

type FrameCardProps = {
  children: ReactNode
  className?: string
}

export default function FrameCard({ children, className = "" }: FrameCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-white/12 bg-white/5 backdrop-blur-2xl shadow-[0_25px_60px_-30px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-white/8" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.08),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.07),transparent_45%)]" />
      <div className="absolute inset-0 rounded-3xl ring-1 ring-white/12" />
      <div className="relative z-10 p-6 md:p-8">{children}</div>
    </div>
  )
}

