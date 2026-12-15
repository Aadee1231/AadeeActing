import { useEffect } from 'react'
import HeroStage from '@/components/home/HeroStage'
import LatestFilm from '@/components/home/LatestFilm'
import FeaturedProject from '@/components/home/FeaturedProject'
import FourWorlds from '@/components/home/FourWorlds'
import SelectedWork from '@/components/home/SelectedWork'
import PersonBehind from '@/components/home/PersonBehind'
import FinalMoment from '@/components/home/FinalMoment'

export default function Home() {
  useEffect(() => {
    document.title = 'Aadee Chheda — Developer, Actor, Creator'
  }, [])

  return (
    <div className="hu">
      <HeroStage />
      <LatestFilm />
      <FeaturedProject />
      <FourWorlds />
      <SelectedWork />
      <PersonBehind />
      <FinalMoment />
    </div>
  )
}
