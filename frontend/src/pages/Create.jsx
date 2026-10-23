import { useEffect } from 'react'
import CreateHero from '@/components/create/CreateHero'
import FilmGallery from '@/components/create/FilmGallery'
import CreateProcess from '@/components/create/CreateProcess'
import CreateOutro from '@/components/create/CreateOutro'

export default function Create() {
  useEffect(() => {
    document.title = 'Create — Aadee Chheda'
  }, [])

  return (
    <div className="hu" data-world="create">
      <CreateHero />
      <FilmGallery />
      <CreateProcess />
      <CreateOutro />
    </div>
  )
}
