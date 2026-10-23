import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section">
      <h1 className="title">404</h1>
      <p className="subtitle mt-2">This page doesn&apos;t exist.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Back home</Link>
    </section>
  )
}
