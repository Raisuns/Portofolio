"use client"

import { useState } from "react"
import { ScrollAnimation } from "./scroll-animation"
import { Award, ExternalLink, X, Calendar, Building } from "lucide-react"
import Image from "next/image"

const certificates = [
  {
    title: "Fundamentals of Artificial Intelligence",
    issuer: "Dicoding Academy",
    date: "2025",
    image: "/ai.png",
    description: "Completed an introductory course on Artificial Intelligence covering basic AI concepts, machine learning fundamentals, data-driven decision making, and ethical considerations in AI development.",
    credentialUrl: "https://drive.google.com/file/d/1_3zBvRQmHCKR2rBsFNLNPYNHaXFUGLCL/view?usp=sharing",
    skills: ["Artificial Intelligence Fundamentals", "Machine Learning Basics", "Deep Learning Concepts","Data for AI","AI Problem Analysis"],
  },
  {
    title: "Introduction to Programming with Python",
    issuer: "Dicoding Academy",
    date: "2025",
    image: "/python.png",
    description: "A basic Python competency certification covering programming logic, data types, branching, looping, functions, and input/output processing. Used as a foundation for simple application development and automation.",
    credentialUrl: "https://drive.google.com/file/d/1mbWtgrXpv7-pE017cvCea-2doMr3wBIO/view?usp=sharing",
    skills: ["Python Fundamentals", "Control Flow & Problem Solving", "Basic Data Structures","Object-Oriented Programming","PEP8 Code Styling","Basic Unit Testing"],
  },
]

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<(typeof certificates)[0] | null>(null)

  return (
    <section id="certificates" className="relative py-24 md:py-32 px-4 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <ScrollAnimation>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary">—</span> Certificates & Credentials
          </h2>
          <p className="text-muted-foreground max-w-2xl mt-4">
            Professional certifications that validate my expertise and commitment to continuous learning.
          </p>
        </ScrollAnimation>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <ScrollAnimation key={cert.title} delay={index * 100}>
              <div
                onClick={() => setSelectedCert(cert)}
                className="group relative bg-card rounded-xl border border-border overflow-hidden cursor-pointer hover:border-primary/50 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
              >
                {/* Certificate Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                  <Image
                    src={cert.image || "/placeholder.svg"}
                    alt={cert.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <Award className="w-8 h-8 text-primary drop-shadow-lg" />
                  </div>
                </div>

                {/* Certificate Info */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                    {cert.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Building size={14} />
                    {cert.issuer}
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={14} />
                    {cert.date}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {cert.skills.slice(0, 2).map((skill) => (
                      <span key={skill} className="px-2 py-0.5 text-xs bg-secondary text-muted-foreground rounded">
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 2 && (
                      <span className="px-2 py-0.5 text-xs bg-secondary text-muted-foreground rounded">
                        +{cert.skills.length - 2}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-card rounded-2xl border border-border overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <X size={20} />
            </button>

            <div className="relative aspect-video overflow-hidden bg-secondary">
              <Image
                src={selectedCert.image || "/placeholder.svg"}
                alt={selectedCert.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{selectedCert.title}</h3>
                  <div className="mt-2 flex items-center gap-4 text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building size={16} />
                      {selectedCert.issuer}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={16} />
                      {selectedCert.date}
                    </span>
                  </div>
                </div>
                <Award className="w-12 h-12 text-primary flex-shrink-0" />
              </div>

              <p className="mt-4 text-muted-foreground">{selectedCert.description}</p>

              <div className="mt-4">
                <p className="text-sm font-medium text-foreground mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 text-sm bg-secondary text-foreground rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={selectedCert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                <ExternalLink size={16} />
                View Credential
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
