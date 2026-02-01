'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ProjectCard } from '@/components/project-card'
import { projects, type Project } from '@/data/projects'
import { Button } from '@/components/ui/button'

const categories = ['all', 'full-stack', 'backend', 'ai', 'cloud'] as const

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<typeof categories[number]>('all')

  const filteredProjects: Project[] =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <main className="bg-background text-foreground">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold text-foreground mb-4">Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            A collection of projects showcasing my expertise in full-stack development, backend systems, cloud infrastructure, and AI integration.
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setActiveCategory(category)}
                variant={activeCategory === category ? 'default' : 'outline'}
                className={`capitalize ${
                  activeCategory === category
                    ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                    : 'border-border hover:bg-secondary'
                }`}
              >
                {category.replace('-', ' ')}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
