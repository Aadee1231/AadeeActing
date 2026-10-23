import { useEffect } from 'react'
import BuildsHero from '@/components/builds/BuildsHero'
import FeaturedBuild from '@/components/builds/FeaturedBuild'
import ProjectGallery from '@/components/builds/ProjectGallery'

export default function Builds() {
  useEffect(() => {
    document.title = 'Builds — Aadee Chheda'
  }, [])

  return (
    <div className="hu" data-world="build">
      <BuildsHero />
      <FeaturedBuild />
      <ProjectGallery />
    </div>
  )
}
