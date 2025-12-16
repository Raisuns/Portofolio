"use client"

import { useState } from "react"
import { ScrollAnimation } from "./scroll-animation"
import { ExternalLink, Github, ChevronRight } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    title: "Gaming Land Page",
    description:"This landing page contains games from hoyoverse and I made it using Html and Css.",
    image: "/Land.png",
    tags: ["Html", "Css", "TailwindCss"],
    liveUrl: "https://xyn-hoyoverse.netlify.app/",
    githubUrl: "https://github.com/Raisuns/Gaming-Land-page",
    featured: true,
  },
  {
    title: "Weather App",
    description: "This website functions as a weather forecast which allows us to know whether it will rain today and so on and this website was built with HTML CSS and tailwindcss.",
    image: "/Weather.png",
    tags: ["Html", "Css", "TailWindCss"],
    liveUrl: "https://wetherap.netlify.app/",
    githubUrl: "https://github.com/Raisuns/Weather-app",
    featured: true,
  },
  {
    title: "Bacchus",
    description: "This website is built with basic HTML and PHP and with styling using Tailwind CSS, this website is built to be dynamic so you have an admin dashboard that allows you to manage this website regularly.",
    image: "/Bacchus.png",
    tags: ["Php", "TailWindCss", "MySql",],
    liveUrl: "https://baccuhss.anomalihitam.my.id/",
    githubUrl: "https://github.com/Raisuns/Bacchus-",
    featured: true,
  },
  {
    title: "Agri Cultur",
    description: "This website is built with basic HTML and PHP and with styling using Tailwind CSS, this website is built to be dynamic so you have an admin dashboard that allows you to manage this website regularly.",
    image: "/agri.png",
    tags: ["Php", "TailwindCss", "MySql"],
    liveUrl: "http://agricultur.anomalihitam.my.id/",
    githubUrl: "https://github.com/Raisuns/Agri-cultur",
    featured: false,
  },
  {
    title: "E-Xyn Shelf",
    description: "This is a static ebook website with basic HTML, Tailwind CSS, and Java script. This website uses a fairly interactive UI.",
    image: "/Manga.png",
    tags: ["Html", "Tailwindcss", "JavaScript"],
    liveUrl: "https://e-xynshelf.netlify.app/",
    githubUrl: "https://github.com/Raisuns/Ebook-Xyn",
    featured: false,
  },
]

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false)
  const displayedProjects = showAll ? projects : projects.slice(0, 3)

  return (
    <section id="projects" className="relative py-24 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary">—</span> Featured Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mt-4">
            A selection of projects I've worked on. Each one presented unique challenges and opportunities to learn.
          </p>
        </ScrollAnimation>

        <div className="mt-12 grid gap-8">
          {displayedProjects.map((project, index) => (
            <ScrollAnimation key={project.title} delay={index * 100}>
              <div className="group relative bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-colors">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Image */}
                  <div className="relative aspect-video md:aspect-auto overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-card/80 via-transparent to-transparent md:hidden" />
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-3">
                      {project.featured && (
                        <span className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded">
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-muted-foreground">{project.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-medium bg-secondary text-muted-foreground rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center gap-4">
                      <a
                        href={project.liveUrl}
                        className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        className="flex items-center gap-2 text-sm text-foreground hover:text-primary transition-colors"
                      >
                        <Github size={16} />
                        Source Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {projects.length > 3 && (
          <ScrollAnimation delay={300}>
            <div className="mt-12 text-center">
              <button
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-secondary text-foreground rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {showAll ? "Show Less" : "View All Projects"}
                <ChevronRight size={16} className={`transition-transform ${showAll ? "rotate-90" : ""}`} />
              </button>
            </div>
          </ScrollAnimation>
        )}
      </div>
    </section>
  )
}
