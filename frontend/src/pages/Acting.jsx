import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import ActHero from '@/components/acting/ActHero'
import ActingAbout from '@/components/acting/ActingAbout'
import ScreenFilms from '@/components/acting/ScreenFilms'
import ActingReel from '@/components/acting/ActingReel'
import ActingCredits from '@/components/acting/ActingCredits'
import PhotoGallery from '@/components/acting/PhotoGallery'
import ActingTraining from '@/components/acting/ActingTraining'
import ActingContact from '@/components/acting/ActingContact'

export default function Acting() {
  const { hash } = useLocation()

  useEffect(() => {
    document.title = 'Acting — Aadee Chheda'
  }, [])

  // Deep links like /acting#reel can't rely on native browser scrolling
  // (content is client-rendered), so scroll after mount / hash change.
  useEffect(() => {
    if (!hash) return
    const el = document.querySelector(hash)
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }, [hash])

  return (
    <div className="hu" data-world="perform">
      <ActHero />
      <ActingAbout />
      <ScreenFilms />
      <ActingReel />
      <ActingCredits />
      <ActingTraining />
      <PhotoGallery />
      <ActingContact />
    </div>
  )
}
