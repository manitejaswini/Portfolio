"use client"

import Link from "next/link"

export default function HeroContent() {
  return (
    <main className="absolute inset-0 z-20 flex items-center justify-center">
      <div className="text-center max-w-2xl px-8">
        <h1 className="text-6xl md:text-7xl md:leading-20 tracking-tight font-light text-white mb-6">
          <span className="font-medium italic instrument">Tejaswini's</span>
          <br />
          <span className="font-light tracking-tight text-white">Portfolio</span>
        </h1>

        <p className="text-sm font-light text-white/70 mb-8 leading-relaxed max-w-lg mx-auto">
          Explore my creative work and projects featuring stunning visual experiences, advanced shader technology, and
          interactive designs that showcase my passion for digital artistry.
        </p>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/dashboard"
            className="px-8 py-3 rounded-full bg-transparent border border-white/30 text-white font-normal text-xs transition-all duration-200 hover:bg-white/10 hover:border-white/50 cursor-pointer"
          >
            View Dashboard
          </Link>
          <Link
            href="/dashboard#contact"
            className="px-8 py-3 rounded-full bg-white text-black font-normal text-xs transition-all duration-200 hover:bg-white/90 cursor-pointer"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </main>
  )
}
