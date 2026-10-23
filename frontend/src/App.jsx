import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import SiteLayout from '@/layouts/SiteLayout'

// Dev-only design lab — lazy chunk, outside SiteLayout, not in public nav.
// Remove this import + route (and src/design-lab/) before production launch.
const DesignLab = lazy(() => import('@/design-lab/DesignLab'))
import Home from '@/pages/Home'
import Acting from '@/pages/Acting'
import Builds from '@/pages/Builds'
import BuildDetail from '@/pages/BuildDetail'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import Placeholder from '@/pages/Placeholder'
import NotFound from '@/pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route
        path="design-lab"
        element={
          <Suspense fallback={<div className="min-h-dvh bg-[#0a0b0f]" />}>
            <DesignLab />
          </Suspense>
        }
      />
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="acting" element={<Acting />} />
        <Route path="builds" element={<Builds />} />
        <Route path="builds/:slug" element={<BuildDetail />} />
        <Route
          path="work"
          element={
            <Placeholder
              title="Work"
              blurb="Professional experience and career work. This section is in progress."
            />
          }
        />
        <Route
          path="create"
          element={
            <Placeholder
              title="Create"
              blurb="Content, experiments, and things made for fun. This section is in progress."
            />
          }
        />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="resume" element={<Navigate to="/work" replace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
