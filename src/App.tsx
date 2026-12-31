import { HashRouter, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/SiteLayout'
import { LabAttemptPage } from './pages/LabAttemptPage'
import { LabIndexPage } from './pages/LabIndexPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PagePendingNotice } from './pages/PagePendingNotice'
import { StyleguidePage } from './pages/StyleguidePage'
import { SITE_PAGES } from './sitePages'

/*
 * HashRouter keeps deep links working on GitHub Pages without a 404.html fallback.
 * The four real routes show a pending notice until Lachlan approves a lab attempt for each page.
 */
export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          {SITE_PAGES.map((sitePage) => (
            <Route key={sitePage.slug} path={sitePage.routePath} element={<PagePendingNotice sitePage={sitePage} />} />
          ))}
          <Route path="/styleguide" element={<StyleguidePage />} />
          <Route path="/lab" element={<LabIndexPage />} />
          <Route path="/lab/:pageSlug/:attemptNumber" element={<LabAttemptPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}
