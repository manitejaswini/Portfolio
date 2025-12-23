"use client"

import Link from "next/link"

export default function FloatingDock() {
  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-30">
      <div className="flex items-center gap-2 px-4 py-3 rounded-full bg-black/40 backdrop-blur-sm border border-white/20">
        <div className="absolute top-0 left-1 right-1 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-full" />

        {/* Navigation */}
        <nav className="flex items-center gap-1">
          <Link
            href="/dashboard#about"
            className="text-white/80 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
          >
            About
          </Link>
          <Link
            href="/dashboard#projects"
            className="text-white/80 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
          >
            Projects
          </Link>
          <Link
            href="/dashboard#contact"
            className="text-white/80 hover:text-white text-xs font-light px-3 py-2 rounded-full hover:bg-white/10 transition-all duration-200"
          >
            Contact
          </Link>
        </nav>
      </div>
    </div>
  )
}
