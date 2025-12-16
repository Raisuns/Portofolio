"use client"

import { useEffect, useRef } from "react"

export function SmokeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const particles: Array<{
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      opacity: number
      life: number
      maxLife: number
    }> = []

    const createParticle = () => {
      return {
        x: Math.random() * canvas.width,
        y: canvas.height + 50,
        size: Math.random() * 100 + 50,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: -Math.random() * 0.5 - 0.2,
        opacity: Math.random() * 0.25 + 0.10,
        life: 0,
        maxLife: Math.random() * 300 + 200,
      }
    }

    for (let i = 0; i < 20; i++) {
      const particle = createParticle()
      particle.y = Math.random() * canvas.height
      particle.life = Math.random() * particle.maxLife
      particles.push(particle)
    }

    const animate = () => {
      ctx.fillStyle = "rgba(20, 20, 30, 0.03)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, index) => {
        particle.x += particle.speedX
        particle.y += particle.speedY
        particle.life++

        const lifeRatio = particle.life / particle.maxLife
        const currentOpacity = particle.opacity * (1 - lifeRatio)

        const gradient = ctx.createRadialGradient(particle.x, particle.y, 0, particle.x, particle.y, particle.size)
        gradient.addColorStop(0, `rgba(100, 200, 180, ${currentOpacity})`)
        gradient.addColorStop(0.5, `rgba(60, 140, 140, ${currentOpacity * 0.5})`)
        gradient.addColorStop(1, "rgba(60, 140, 140, 0)")

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        if (particle.life >= particle.maxLife) {
          particles[index] = createParticle()
        }
      })

      requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: "linear-gradient(to bottom, #0f0f1a, #1a1a2e)" }}
    />
  )
}
