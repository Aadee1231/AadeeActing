// Fonts are injected only when the lab route mounts, so production pages
// never pay for them.
let injected = false

export function injectLabFonts() {
  if (injected || typeof document === 'undefined') return
  injected = true
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href =
    'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..700&family=Space+Grotesk:wght@400;500&display=swap'
  document.head.appendChild(link)
}
