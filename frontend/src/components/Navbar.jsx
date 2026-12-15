import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import site from '@/content/site.json'

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/work', label: 'Professional' },
  { to: '/acting', label: 'Acting' },
  { to: '/builds', label: 'Builds' },
  { to: '/create', label: 'Content' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// In-page sections of the acting portfolio (was the whole site's nav)
const actingAnchors = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#films', label: 'Films' },
  { href: '#reel', label: 'Reel' },
  { href: '#credits', label: 'Credits' },
  { href: '#training', label: 'Training' },
  { href: '#photos', label: 'Photos' },
  { href: '#contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `text-sm transition-colors ${
    isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onActing = pathname === '/acting'
  const close = () => setOpen(false)
  const toggleRef = useRef(null)

  // close the mobile menu on route change or Escape
  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08080d]/80 backdrop-blur-md supports-[backdrop-filter]:bg-[#08080d]/60">
      <div className="hu-safe-x mx-auto flex h-16 max-w-[76rem] items-center justify-between">
        <Link
          to="/"
          onClick={close}
          className="flex items-center gap-2.5 hover:opacity-90"
          aria-label="Aadee Chheda — home"
        >
          <img src="/favicon.svg" alt="" className="h-6 w-6" />
          <span className="hu-display text-[0.8rem] font-semibold tracking-[0.14em]">AADEE&nbsp;CHHEDA</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.slice(1).map((i) => (
            <NavLink key={i.to} to={i.to} className={linkClass}>
              {i.label}
            </NavLink>
          ))}
          {onActing && <a href={site.resumeUrl} className="btn-primary ml-2" download>Résumé</a>}
        </nav>

        <button
          ref={toggleRef}
          className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Acting sub-navigation (desktop) — preserves the original one-page anchors */}
      {onActing && (
        <div className="hidden border-t border-white/[0.07] lg:block">
          <nav className="mx-auto flex max-w-[76rem] items-center gap-6 overflow-x-auto px-10 py-1.5" aria-label="Acting sections">
            {actingAnchors.map((i) => (
              <a key={i.href} href={i.href}
                 className="whitespace-nowrap text-[0.65rem] uppercase tracking-[0.22em] text-neutral-500 transition-colors hover:text-[var(--hu-perform,#e8b45f)]">
                {i.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {open && (
        <div className="border-t border-white/10 lg:hidden">
          <nav className="hu-safe-x hu-safe-b flex flex-col py-2" aria-label="Mobile">
            {navItems.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                end={i.end}
                onClick={close}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-3 text-base ${
                    isActive ? 'text-white' : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {i.label}
              </NavLink>
            ))}
            {onActing && (
              <div className="mt-2 border-t border-white/10 pt-2">
                {actingAnchors.map((i) => (
                  <a key={i.href} href={i.href} onClick={close}
                     className="block rounded-lg px-3 py-2.5 text-sm text-neutral-400 hover:bg-white/5 hover:text-white">
                    {i.label}
                  </a>
                ))}
                <a href={site.resumeUrl} className="btn-primary mt-3 w-full" download>Résumé</a>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
