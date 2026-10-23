export default function Placeholder({ title, blurb, children }) {
  return (
    <section className="section">
      <h1 className="title">{title}</h1>
      <p className="subtitle mt-2">{blurb}</p>
      {children && <div className="mt-6">{children}</div>}
    </section>
  )
}
