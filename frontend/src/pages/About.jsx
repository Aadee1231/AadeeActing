import { useEffect } from 'react'
import AboutHero from '@/components/about/AboutHero'
import StoryChapters from '@/components/about/StoryChapters'
import Facets from '@/components/about/Facets'
import NowSection from '@/components/about/NowSection'
import AboutGallery from '@/components/about/AboutGallery'
import UniverseIndex from '@/components/about/UniverseIndex'

export default function About() {
  useEffect(() => {
    document.title = 'About — Aadee Chheda'
  }, [])

  return (
    <div className="hu">
      <AboutHero />
      <StoryChapters />
      <Facets />
      <NowSection />
      <AboutGallery />
      <UniverseIndex />
    </div>
  )
}
