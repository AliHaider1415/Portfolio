import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { experience } from '@/data/projects'
import { Briefcase, GraduationCap } from 'lucide-react'

export const metadata = {
  title: 'About | Ali Haider',
  description: 'Learn more about Ali Haider, Full Stack Developer and Cloud Engineer',
}

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-foreground mb-4">About Me</h1>
          <p className="text-xl text-muted-foreground">
            Full Stack Developer and Cloud Engineer passionate about building scalable systems and intelligent applications.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Professional Summary */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-4">Professional Summary</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              I am a dedicated Full Stack Developer and Cloud Engineer with 4+ years of professional experience building scalable web applications and cloud infrastructure. My journey started with a passion for solving complex problems through code, and has evolved into expertise across the entire stack.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              I specialize in building end-to-end solutions using modern technologies like React, Next.js, Node.js, and Google Cloud Platform. My approach focuses on writing clean, maintainable code and creating performant systems that deliver real business value.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Beyond development, I&apos;m deeply interested in AI integration, DevOps practices, and mentoring junior developers. I believe in continuous learning and staying at the forefront of technology trends.
            </p>
          </div>

          {/* Experience Timeline */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-8">Experience</h2>
            <div className="space-y-8">
              {experience.map((exp, idx) => (
                <div key={idx} className="relative pl-8 border-l border-accent/30">
                  <div className="absolute -left-3 top-0 w-6 h-6 bg-accent rounded-full border-4 border-background" />
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Briefcase className="h-5 w-5 text-accent" />
                      <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    </div>
                    <p className="text-accent font-semibold mb-1">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mb-3">{exp.period}</p>
                    <p className="text-muted-foreground mb-3">{exp.description}</p>
                    <ul className="space-y-1">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="text-muted-foreground flex items-start">
                          <span className="text-accent mr-2">→</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-8">Education</h2>
            <div className="bg-secondary border border-border rounded-xl p-6">
              <div className="flex items-start gap-4">
                <GraduationCap className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-foreground">Bachelor of Engineering</h3>
                  <p className="text-accent font-semibold mb-1">Software Engineering</p>
                  <p className="text-muted-foreground">NUST (National University of Sciences and Technology)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-8">Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-secondary border border-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Excellence</h3>
                <p className="text-muted-foreground">
                  I strive for high quality in everything I build, from code architecture to user experience.
                </p>
              </div>
              <div className="bg-secondary border border-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Continuous Learning</h3>
                <p className="text-muted-foreground">
                  Technology evolves rapidly. I stay updated with latest tools, frameworks, and best practices.
                </p>
              </div>
              <div className="bg-secondary border border-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Collaboration</h3>
                <p className="text-muted-foreground">
                  Great products are built by teams. I believe in clear communication and shared ownership.
                </p>
              </div>
              <div className="bg-secondary border border-border rounded-xl p-6">
                <h3 className="text-lg font-bold text-foreground mb-2">Impact</h3>
                <p className="text-muted-foreground">
                  I focus on building solutions that create real value and solve meaningful problems.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
