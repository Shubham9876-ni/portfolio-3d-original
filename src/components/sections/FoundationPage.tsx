import { ContactSection } from './ContactSection'
import { GlobeSection } from './GlobeSection'
import { HeroSection } from './HeroSection'
import { ProfileSections } from './ProfileSections'
import { ProjectShowcase } from './ProjectShowcase'

export function FoundationPage() {
  return (
    <>
      <HeroSection />
      <GlobeSection />
      <ProjectShowcase />
      <ProfileSections />
      <ContactSection />
    </>
  )
}
