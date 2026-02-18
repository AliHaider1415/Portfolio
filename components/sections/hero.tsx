'use client'

import Link from 'next/link'
import { ArrowRight, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div
            className={`space-y-6 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <div>
              <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4 leading-tight">
                <span className="text-balance">
                  Software <span className="text-accent">|</span> Cloud Engineer
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Building scalable, performant web applications and intelligent systems that drive business value.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 group"
                asChild
              >
                <Link href="/projects">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-secondary bg-transparent"
                asChild
              >
                <a href="https://drive.google.com/file/d/1xTDggMdSj2BqWDxABloDe_RlM0i1y_AI/view?usp=drive_link" download>
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-secondary bg-transparent"
                asChild
              >
                <Link href="/contact">Contact Me</Link>
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-accent">2+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
              {/* <div>
                <p className="text-2xl font-bold text-accent">15+</p>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div> */}
              <div>
                <p className="text-2xl font-bold text-accent">GCP</p>
                <p className="text-sm text-muted-foreground">ACE Certified</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div
            className={`transition-all duration-700 delay-200 ${
              isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="relative">
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl blur-3xl" />
              
              {/* Code Block Visual */}
              <div className="relative bg-secondary border border-border rounded-2xl p-6 backdrop-blur">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="font-mono text-sm space-y-2 text-muted-foreground">
                    <div>
                      <span className="text-accent">const</span> portfolio{' '}
                      <span className="text-accent">=</span> {'{'}
                    </div>
                    <div className="ml-4">
                      developer: <span className="text-accent">'Ali Haider'</span>,
                    </div>
                    <div className="ml-4">
                      skills: [<span className="text-accent">'Django'</span>,{' '}
                      <span className="text-accent">'Nest.js'</span>,{' '}
                      <span className="text-accent">'Docker'</span>,{' '}
                      <span className="text-accent">'Kubernetes'</span>,{' '}
                      <span className="text-accent">'GCP'</span>],
                    </div>
                    <div className="ml-4">
                      passion: <span className="text-accent">'Building at scale'</span>,
                    </div>
                    <div>{'}'};</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
