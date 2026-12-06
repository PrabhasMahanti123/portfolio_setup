import dynamic from 'next/dynamic'
import { HeroNew } from "../components/hero-new"
import { NavbarDock } from "../components/navbar-dock"
import { ShootingStars } from "@/components/ui/shooting-stars"
import { StarsBackground } from "@/components/ui/stars-background"
import { BlobCursor } from "@/components/ui/blob-cursor"
import { NeuralNetwork } from "@/components/ui/neural-network"
import { ScrollProgress } from "@/components/ui/scroll-progress"

const AboutSection = dynamic(() => import("../components/about-section").then(mod => ({ default: mod.AboutSection })), {
  loading: () => <div className="h-20" />
})

const ProjectsBento = dynamic(() => import("../components/projects-bento").then(mod => ({ default: mod.ProjectsBento })), {
  loading: () => <div className="py-32 text-center text-white/50">Loading projects...</div>
})

const TimelineSection = dynamic(() => import("../components/timeline-section").then(mod => ({ default: mod.TimelineSection })), {
  loading: () => <div className="py-32 text-center text-white/50">Loading experience...</div>
})

const CertificationsSection = dynamic(() => import("../components/certifications-section").then(mod => ({ default: mod.CertificationsSection })), {
  loading: () => <div className="py-32 text-center text-white/50">Loading certifications...</div>
})

const PublicationsSection = dynamic(() => import("../components/publications-section").then(mod => ({ default: mod.PublicationsSection })))

const ContactHologram = dynamic(() => import("../components/contact-hologram").then(mod => ({ default: mod.ContactHologram })), {
  loading: () => <div className="py-32 text-center text-white/50">Initializing connection...</div>
})

const Footer = dynamic(() => import("../components/footer").then(mod => ({ default: mod.Footer })), {
  loading: () => <div className="py-16 text-center">Loading...</div>
})

const SkillsSection = dynamic(() => import("../components/skills-section").then(mod => ({ default: mod.SkillsSection })), {
  loading: () => <div className="py-32 text-center text-white/50">Loading skills...</div>
})

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-violet-500/30 relative overflow-hidden">
      <BlobCursor />
      <ScrollProgress />
      <NeuralNetwork />
      <ShootingStars />
      <StarsBackground />
      <div className="relative z-10 w-full">
        <NavbarDock />
        <HeroNew />
        <AboutSection />
        <ProjectsBento />
        <SkillsSection />
        <TimelineSection />
        <CertificationsSection />
        <PublicationsSection />
        <ContactHologram />
        <Footer />
      </div>
    </main>
  )
}
