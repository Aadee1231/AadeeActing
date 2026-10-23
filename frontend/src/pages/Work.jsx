import { useEffect } from 'react'
import WorkHero from '@/components/work/WorkHero'
import ExperienceTimeline from '@/components/work/ExperienceTimeline'
import CaseStudies from '@/components/work/CaseStudies'
import SkillsMatrix from '@/components/work/SkillsMatrix'
import EducationSection from '@/components/work/EducationSection'
import ResumeSection from '@/components/work/ResumeSection'
import WorkContact from '@/components/work/WorkContact'

export default function Work() {
  useEffect(() => {
    document.title = 'Professional — Aadee Chheda'
  }, [])

  return (
    <div className="hu" data-world="work">
      <WorkHero />
      <ExperienceTimeline />
      <CaseStudies />
      <SkillsMatrix />
      <EducationSection />
      <ResumeSection />
      <WorkContact />
    </div>
  )
}
