import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { projects } from '@/data/projects'

interface ProjectDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

export function generateMetadata(props: ProjectDetailPageProps) {
  const { slug } = require('node:util').promisify(async () => {
    const params = await props.params
    return params
  })()
  
  const project = projects.find((p) => p.slug === slug)
  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.title} | Ali Haider`,
    description: project.shortDescription,
  }
}

export default async function ProjectDetailPage(props: ProjectDetailPageProps) {
  const params = await props.params
  const project = projects.find((p) => p.slug === params.slug)

  if (!project) {
    notFound()
  }

  const allTech = [
    ...(project.techStack.frontend || []),
    ...(project.techStack.backend || []),
    ...(project.techStack.cloud || []),
    ...(project.techStack.database || []),
    ...(project.techStack.ai || []),
  ]

  return (
    <main className="bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center text-accent hover:text-accent/80 mb-8 transition-colors"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Link>

          <h1 className="text-5xl font-bold text-foreground mb-4">{project.title}</h1>
          <p className="text-xl text-muted-foreground mb-8">{project.shortDescription}</p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            {project.liveDemo && (
              <Button
                asChild
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Live Demo
                </a>
              </Button>
            )}
            {project.github && (
              <Button asChild variant="outline" className="border-border hover:bg-secondary bg-transparent">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  GitHub
                </a>
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Overview */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Overview</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{project.overview}</p>
          </div>

          {/* Problem Statement */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Problem Statement</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          {/* Features */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Features</h2>
            <ul className="space-y-3">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-accent mr-3 font-bold">•</span>
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Tech Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.techStack.frontend && project.techStack.frontend.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Frontend</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.frontend.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full border border-accent/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.techStack.backend && project.techStack.backend.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Backend</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.backend.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full border border-accent/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.techStack.cloud && project.techStack.cloud.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Cloud & DevOps</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.cloud.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full border border-accent/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.techStack.database && project.techStack.database.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Database</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.database.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full border border-accent/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.techStack.ai && project.techStack.ai.length > 0 && (
                <div>
                  <h3 className="font-semibold text-foreground mb-2">AI & Integrations</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.ai.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full border border-accent/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Challenges</h3>
              <ul className="space-y-2">
                {project.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-accent mr-3">→</span>
                    <span className="text-muted-foreground">{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Solutions</h3>
              <ul className="space-y-2">
                {project.solutions.map((solution, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-accent mr-3">✓</span>
                    <span className="text-muted-foreground">{solution}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Future Improvements */}
          {project.futureImprovements.length > 0 && (
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Future Improvements</h2>
              <ul className="space-y-2">
                {project.futureImprovements.map((improvement, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-accent mr-3">⚡</span>
                    <span className="text-muted-foreground">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
