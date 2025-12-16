"use client"

import { useState } from "react"
import Image from "next/image"

export function LanyardPhoto() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="relative">
      {/* Lanyard String */}
      <svg className="absolute -top-20 left-1/2 -translate-x-1/2 w-32 h-24" viewBox="0 0 100 80">
        <defs>
          <linearGradient id="lanyardGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3b8888" />
            <stop offset="100%" stopColor="#64c8b4" />
          </linearGradient>
        </defs>
        <path
          d="M 50 0 Q 30 40 50 75"
          stroke="url(#lanyardGradient)"
          strokeWidth="3"
          fill="none"
          className="animate-swing origin-top"
        />
        <circle cx="50" cy="0" r="5" fill="#64c8b4" />
      </svg>

      {/* Badge/Photo Container */}
      <div
        className="relative animate-swing"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Clip at top */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-6 bg-gradient-to-b from-primary to-primary/80 rounded-t-lg z-10" />

        {/* Badge */}
        <div
          className={`relative w-64 sm:w-72 md:w-80 aspect-[3/4] bg-card rounded-xl border-2 border-border overflow-hidden shadow-2xl transition-all duration-500 ${
            isHovered ? "scale-105 shadow-primary/20" : ""
          }`}
        >
          {/* Photo */}
          <div className="absolute inset-4 rounded-lg overflow-hidden">
            <Image src="/pfp.Jpg" alt="Profile Photo" fill className="object-cover" />
          </div>

          {/* Badge Info */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-card via-card/90 to-transparent p-4 pt-12">
            <p className="text-primary font-bold text-lg">Rais Uno</p>
            <p className="text-muted-foreground text-sm">Back End Developer</p>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-primary animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  )
}
