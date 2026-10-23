import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import professional from '@/content/professional.json'

// /resume is a real document, not an SPA route — leave the app shell and let
// the browser open the PDF. Fallback link stays visible if something blocks it.
export default function ResumeRedirect() {
  useEffect(() => {
    window.location.replace(professional.resume.viewUrl)
  }, [])

  return (
    <section className="section">
      <h1 className="title">Résumé</h1>
      <p className="subtitle mt-2">
        Opening the résumé PDF…{' '}
        <a href={professional.resume.viewUrl} className="text-white underline">
          click here if it doesn&apos;t open
        </a>
        .
      </p>
      <Link to="/work" className="btn-ghost mt-6 inline-flex">Back to Professional</Link>
    </section>
  )
}
