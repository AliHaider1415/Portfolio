import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Project } from '@/data/projects'

export function ProjectCard({ project }: { project: Project }) {
  const techStack = [
    ...(project.techStack.frontend || []),
    ...(project.techStack.backend || []),
    ...(project.techStack.cloud || []),
  ].slice(0, 3)

  return (
    <div className="group bg-background border border-border rounded-xl overflow-hidden hover:border-accent/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image Placeholder */}
      <div className="h-48 bg-gradient-to-br from-accent/20 to-accent/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-4xl font-bold text-accent/30 group-hover:text-accent/50 transition-colors">
              {project.title.split(' ')[0][0]}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full border border-accent/20">
            {project.category.replace('-', ' ')}
          </span>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {project.shortDescription}
        </p>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-2 mb-6">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-secondary text-xs text-foreground rounded border border-border"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* View Details Button */}
        <Button
          asChild
          variant="ghost"
          className="w-full text-accent hover:text-accent hover:bg-accent/10"
        >
          <Link href={`/projects/${project.slug}`} className="group/btn">
            View Details
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </div>
  )
}
