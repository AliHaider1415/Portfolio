import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { certifications } from '@/data/projects'
import { Award, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata = {
  title: 'Certifications | Ali Haider',
  description: 'Professional certifications and credentials',
}

export default function CertificationsPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />

      {/* Page Header */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-foreground mb-4">Certifications</h1>
          <p className="text-xl text-muted-foreground">
            Professional credentials and verified expertise across cloud platforms and development frameworks.
          </p>
        </div>
      </section>

      {/* Certifications Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.map((cert, idx) => (
              <div
                key={idx}
                className="bg-secondary border border-border rounded-xl p-6 hover:border-accent/50 transition-all duration-300 hover:shadow-lg"
              >
                {/* Icon and Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    <Award className="h-8 w-8 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{cert.title}</h3>
                    <p className="text-accent font-semibold text-sm">{cert.issuer}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-4">{cert.description}</p>

                {/* Credential ID and Year */}
                <div className="space-y-2 mb-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Credential ID: {cert.credentialId}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Issued: {cert.year}</p>
                </div>

                {/* Verify Button */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full border-border hover:bg-secondary bg-transparent"
                  disabled
                >
                  Verify Credential
                </Button>
              </div>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-12 bg-accent/10 border border-accent/20 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-bold text-foreground mb-2">Always Learning</h3>
                <p className="text-muted-foreground">
                  I actively pursue professional development and stay current with industry standards. Check back soon for additional certifications and specialized training.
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
