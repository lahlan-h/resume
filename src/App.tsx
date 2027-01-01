import type { ComponentType } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import { AboutPage } from './pages/about/AboutPage'
import { CoverLetterPage } from './pages/cover-letter/CoverLetterPage'
import { LabAttemptPage } from './pages/LabAttemptPage'
import { LabIndexPage } from './pages/LabIndexPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ReflectionPage } from './pages/reflection/ReflectionPage'
import { ResumePage } from './pages/resume/ResumePage'
import { StyleguidePage } from './pages/StyleguidePage'
import { SITE_PAGES, type SitePageSlug } from './sitePages'

const PAGE_COMPONENT_BY_SLUG: Record<SitePageSlug, ComponentType> = {
  about: AboutPage,
  resume: ResumePage,
  reflection: ReflectionPage,
  'cover-letter': CoverLetterPage,
}

/*
 * HashRouter keeps deep links working on GitHub Pages without a 404.html fallback.
 * /styleguide and /lab are Lachlan's design review pages: open by address, deliberately not linked from the site.
 */
export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          {SITE_PAGES.map((sitePage) => {
            const PageComponent = PAGE_COMPONENT_BY_SLUG[sitePage.slug]
            return <Route key={sitePage.slug} path={sitePage.routePath} element={<PageComponent />} />
          })}
          <Route path="/styleguide" element={<StyleguidePage />} />
          <Route path="/lab" element={<LabIndexPage />} />
          <Route path="/lab/:pageSlug/:attemptNumber" element={<LabAttemptPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
