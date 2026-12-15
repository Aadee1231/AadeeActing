import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Hash sections that used to live on the single-page site (aadeec.com/#reel, etc.)
// They now live on /acting — forward them so old links keep working.
const LEGACY_HASHES = new Set(['#home', '#about', '#credits', '#reel', '#films', '#training', '#photos', '#contact'])

export default function SiteLayout() {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (pathname === '/' && LEGACY_HASHES.has(hash)) {
      navigate(`/acting${hash}`, { replace: true })
    }
  }, [pathname, hash, navigate])

  // New pages should start at the top; in-page hash scrolling is handled
  // natively by anchor links and by the acting page's deep-link effect.
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="min-h-dvh bg-theme">
      <Navbar />
      <Toaster position="top-center" />
      <Outlet />
      <Footer />
    </div>
  )
}
