// Shared universe backdrop — starfield, four world nebulae, horizon light.
// Pure CSS; safe without JS animation and under reduced motion.
export default function Universe({ horizon = true }) {
  return (
    <div className="hu-sky" aria-hidden="true">
      <div className="hu-stars" />
      <div className="hu-nebula" />
      {horizon && <div className="hu-horizon" />}
    </div>
  )
}
