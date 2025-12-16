"use client"

import { ScrollAnimation } from "./scroll-animation"
import { Github, Linkedin, Mail } from "lucide-react"

const socialLinks = [
  { icon: Github, href: "https://github.com/Raisuns", label: "GitHub" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "#contact", label: "Email" },
]

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary">—</span> About Me
          </h2>
        </ScrollAnimation>

        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          <ScrollAnimation delay={100}>
            <div className="space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                I’m a backend-focused developer who enjoys turning complex logic into clean, stable, and efficient systems.
                I work at the layer most people never see where performance, security, and structure truly matter.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                My current mission is to build systems that feel invisible to the user but powerful to the product.
                I specialize in APIs, database architecture, and server-side engineering built for speed, reliability, and scale..
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                When I’m not coding, you’ll find me experimenting with tools, refining my craft, contributing to open-source, or exploring new fields like machine learning to continuously push my skills forward.
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation delay={200} direction="right">
            <div className="bg-card rounded-xl border border-border p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6">Quick Facts</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-primary">▹</span>
                  <span className="text-muted-foreground">2+ years of professional experience</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">▹</span>
                  <span className="text-muted-foreground">Backend engineering & system architecture</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">▹</span>
                  <span className="text-muted-foreground">Contributing to open-source communities that I learn from</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">▹</span>
                  <span className="text-muted-foreground">Driven by backend engineering, problem-solving, and applied machine learning</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">Connect with me</p>
                <div className="flex gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="p-2 rounded-lg bg-secondary text-muted-foreground hover:text-primary hover:bg-secondary/80 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
