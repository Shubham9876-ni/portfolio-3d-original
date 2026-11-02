import { AboutSection } from './profile/AboutSection'
import { CertificationsSection } from './profile/CertificationsSection'
import { EducationSection } from './profile/EducationSection'
import { ExperienceSection } from './profile/ExperienceSection'
import { ResumeSection } from './profile/ResumeSection'
import { SkillsSection } from './profile/SkillsSection'

/**
 * Phase 7 profile content. Kept as one boundary so the earlier foundation,
 * globe and project sections can remain unchanged.
 */
export function ProfileSections() {
  return (
    <>
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <ResumeSection />
    </>
  )
}
