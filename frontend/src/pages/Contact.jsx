import { useEffect } from 'react'
import ContactHero from '@/components/contact/ContactHero'
import ContactSection from '@/components/contact/ContactSection'

export default function Contact() {
  useEffect(() => {
    document.title = 'Contact — Aadee Chheda'
  }, [])

  return (
    <div className="hu">
      <ContactHero />
      <ContactSection />
    </div>
  )
}
