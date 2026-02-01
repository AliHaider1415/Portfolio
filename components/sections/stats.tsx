import { stats } from '@/data/projects'

export function StatsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
              {stats.yearsOfExperience}+
            </p>
            <p className="text-muted-foreground text-sm">Years of Experience</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
              {stats.projectsCompleted}+
            </p>
            <p className="text-muted-foreground text-sm">Projects Completed</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-accent mb-2">GCP</p>
            <p className="text-muted-foreground text-sm">ACE Certified</p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-bold text-accent mb-2">
              {stats.techStackCount}+
            </p>
            <p className="text-muted-foreground text-sm">Tech Stack</p>
          </div>
        </div>
      </div>
    </section>
  )
}
