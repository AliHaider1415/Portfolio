import { skills } from '@/data/projects'

export function SkillsSection() {
  const skillCategories = [
    {
      title: 'Frontend',
      skills: skills.frontend,
      icon: '🎨',
    },
    {
      title: 'Backend',
      skills: skills.backend,
      icon: '⚙️',
    },
    {
      title: 'Cloud & DevOps',
      skills: skills.cloud,
      icon: '☁️',
    },
    {
      title: 'Databases',
      skills: skills.databases,
      icon: '🗄️',
    },
    {
      title: 'AI & Integrations',
      skills: skills.ai,
      icon: '🤖',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive toolkit built through years of professional development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-secondary border border-border rounded-xl p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full border border-accent/20 hover:bg-accent/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
