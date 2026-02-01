import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/sections/hero'
import { StatsSection } from '@/components/sections/stats'
import { SkillsSection } from '@/components/sections/skills'
import { FeaturedProjectsSection } from '@/components/sections/featured-projects'

export const metadata = {
  title: 'Ali Haider | Full Stack Developer & Cloud Engineer',
  description: 'Building scalable, performant web applications and intelligent systems.',
}

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <SkillsSection />
      <FeaturedProjectsSection />
      <Footer />
    </main>
  )
}
