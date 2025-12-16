"use client"

import { useEffect, useRef } from "react"
import { LanyardPhoto } from "./lanyard-photo"
import { ChevronDown } from "lucide-react"

export function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const title = titleRef.current
    const subtitle = subtitleRef.current

    if (title) {
      title.style.opacity = "0"
      title.style.transform = "translateY(30px)"
      setTimeout(() => {
        title.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
        title.style.opacity = "1"
        title.style.transform = "translateY(0)"
      }, 200)
    }

    if (subtitle) {
      subtitle.style.opacity = "0"
      subtitle.style.transform = "translateY(30px)"
      setTimeout(() => {
        subtitle.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)"
        subtitle.style.opacity = "1"
        subtitle.style.transform = "translateY(0)"
      }, 400)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-8 lg:gap-16 items-center pt-20">
        <div className="text-center lg:text-left order-2 lg:order-1">
          <h1
            ref={titleRef}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance"
          >
            Back End
            <br />
            <span className="text-primary">Developer</span>
          </h1>
          <p
            ref={subtitleRef}
            className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty"
          >
            Back-End Developer who enjoys designing server architecture, optimizing performance, and creating clean logic.
            For me, features that seem simple on the surface must have a strong foundation behind them.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-border text-foreground rounded-lg font-medium hover:bg-secondary transition-colors"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 flex justify-center">
          <LanyardPhoto />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <ChevronDown size={32} />
      </a>
    </section>
  )
}
