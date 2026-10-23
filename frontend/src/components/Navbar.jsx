import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import site from '@/content/site.json'

const hubItems = [
  { to: '/builds', label: 'Builds' },
  { to: '/acting', label: 'Acting' },
  { to: '/work', label: 'Work' },
  { to: '/create', label: 'Create' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// In-page sections of the acting portfolio (was the whole site's nav)
const actingAnchors = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#credits', label: 'Credits' },
  { href: '#reel', label: 'Reel' },
  { href: '#training', label: 'Training' },
  { href: '#photos', label: 'Photos' },
  { href: '#contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `text-sm ${isActive ? 'text-white' : 'text-neutral-300 hover:text-white'}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const onActing = pathname === '/acting'
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/60 border-b border-white/10">
      <div className="container flex h-16 items-center justify-between">
        {/* 🔗 Brand acts as 'Home' */}
        <Link
          to="/"
          onClick={close}
          className="flex items-center gap-2 font-display text-xl tracking-tight hover:opacity-90"
          aria-label="Go to home"
        >
          <img src="/favicon.svg" alt="" className="h-6 w-6" />
          <span>{site.name}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {hubItems.map(i => (
            <NavLink key={i.to} to={i.to} className={linkClass}>
              {i.label}
            </NavLink>
          ))}
          {onActing && <a href={site.resumeUrl} className="btn-primary ml-2" download>Résumé</a>}
        </nav>

        <button className="md:hidden p-2 rounded-lg hover:bg-white/10" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          {open ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>

      {/* Acting sub-navigation (desktop) — preserves the original one-page anchors */}
      {onActing && (
        <div className="hidden md:block border-t border-white/10">
          <nav className="container flex items-center gap-5 overflow-x-auto py-2" aria-label="Acting sections">
            {actingAnchors.map(i => (
              <a key={i.href} href={i.href} className="text-xs text-neutral-300 hover:text-white whitespace-nowrap">
                {i.label}
              </a>
            ))}
          </nav>
        </div>
      )}

      {open && (
        <div className="md:hidden border-t border-white/10">
          <div className="container py-3 space-y-2">
            {hubItems.map(i => (
              <NavLink key={i.to} to={i.to} onClick={close}
                       className="block w-full text-left px-2 py-2 rounded-lg hover:bg-white/10 text-sm">
                {i.label}
              </NavLink>
            ))}
            {onActing && (
              <div className="pt-2 mt-2 border-t border-white/10">
                {actingAnchors.map(i => (
                  <a key={i.href} href={i.href} onClick={close}
                     className="block w-full text-left px-2 py-2 rounded-lg hover:bg-white/10 text-sm text-neutral-300">
                    {i.label}
                  </a>
                ))}
                <a href={site.resumeUrl} className="btn-primary w-full mt-2" download>Résumé</a>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
