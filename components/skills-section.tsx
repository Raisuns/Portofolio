"use client"

import { ScrollAnimation } from "./scroll-animation"

const skills = [
  {
    name: "JavaScript",
    level: 95,
    color: "bg-yellow-500",
    icon: "JS",
  },
  {
    name: "MySQL",
    level: 95,
    color: "bg-blue-600",
    icon: "🐬",
  },
  {
    name: "React",
    level: 80,
    color: "bg-yellow-500",
    icon: "⚛️",
  },
  {
    name: "TypeScript",
    level: 80,
    color: "bg-blue-500",
    icon: "TS",
  },
  {
    name: "TailwindCSS",
    level: 85,
    color: "bg-cyan-500",
    icon: "🌬️",
  },
  {
    name: "Php",
    level: 85,
    color: "bg-foreground",
    icon: "🐘",
  },
  {
    name: "Node.js",
    level: 85,
    color: "bg-green-500",
    icon: "🟢",
  },
  {
    name: "Python",
    level: 80,
    color: "bg-yellow-400",
    icon: "🐍",
  },
  {
    name: "Docker",
    level: 85,
    color: "bg-blue-400",
    icon: "🐳",
  },
]

const tools = ["Git", "VS Code", "Figma", "Git Hub", "Vercel", "Netlify", "My Sql", "Docker", "Tailwind CSS", ]

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-24 md:py-32 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary">—</span> Skills & Technologies
          </h2>
          <p className="text-muted-foreground max-w-2xl mt-4">
            Technologies I've been working with and mastered over the years.
          </p>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 gap-12 mt-12">
          {/* Programming Languages */}
          <ScrollAnimation delay={100}>
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-foreground">Programming Languages </h3>
              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={skill.name} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center text-sm font-mono">
                          {skill.icon}
                        </span>
                        <span className="text-foreground font-medium">{skill.name}</span>
                      </div>
                      <span className="text-muted-foreground text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                        style={{
                          width: `${skill.level}%`,
                          animationDelay: `${index * 100}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimation>

          {/* Tools & Other Skills */}
          <ScrollAnimation delay={200} direction="right">
            <div className="space-y-6">
              <h3 className="text-xl font-semibold text-foreground">Tools & Technologies</h3>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool, index) => (
                  <ScrollAnimation key={tool} delay={index * 50}>
                    <span className="px-4 py-2 bg-secondary text-foreground rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default">
                      {tool}
                    </span>
                  </ScrollAnimation>
                ))}
              </div>

              <div className="mt-8 p-6 bg-card rounded-xl border border-border">
                <h4 className="text-lg font-semibold text-foreground mb-4">What I Do Best</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-primary mt-1">✦</span>
                    Full-stack web application development
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-primary mt-1">✦</span>
                    Backend Engineering atau Backend Systems
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-primary mt-1">✦</span>
                    Database architecture and optimization
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <span className="text-primary mt-1">✦</span>
                    Release Management & Development Workflow
                  </li>
                </ul>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
