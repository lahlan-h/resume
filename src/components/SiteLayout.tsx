import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { NavLink, Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { profile } from '../content/profile'
import { SITE_PAGES } from '../sitePages'
import { DecorationErrorBoundary } from './DecorationErrorBoundary'
import { GlyphWall } from './GlyphWall'
import { DEFAULT_GLYPH_WALL_VARIANT, type GlyphWallVariant } from './glyphWallSettings'

/** Lets /styleguide switch the wall's open review choices; the choice then follows you to every other page. */
export type GlyphWallReviewContext = {
  glyphWallVariant: GlyphWallVariant
  setGlyphWallVariant: (glyphWallVariant: GlyphWallVariant) => void
}

/** The title index.html ships with, used on routes that are not one of the four pages. */
const DEFAULT_DOCUMENT_TITLE = document.title

/** The assessed page a path belongs to: its real route, or one of its lab attempts. */
function findSitePageForPath(pathname: string) {
  return SITE_PAGES.find((sitePage) => pathname === sitePage.routePath || pathname.startsWith(`/lab/${sitePage.slug}/`))
}

function SitePageLinks({ listClassName, linkClassName }: { listClassName: string; linkClassName: string }) {
  return (
    <ul className={listClassName}>
      {SITE_PAGES.map((sitePage) => (
        <li key={sitePage.slug}>
          <NavLink className={linkClassName} to={sitePage.routePath} end>
            {sitePage.navigationLabel}
          </NavLink>
        </li>
      ))}
    </ul>
  )
}

/** Shared frame for every route: glyph wall behind, navigation on top, page content in <main>. */
export function SiteLayout() {
  const [glyphWallVariant, setGlyphWallVariant] = useState(DEFAULT_GLYPH_WALL_VARIANT)
  const glyphWallReviewContext: GlyphWallReviewContext = { glyphWallVariant, setGlyphWallVariant }
  const mainContentRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const navigationType = useNavigationType()

  /*
   * A followed link opens the new page at its title and moves keyboard focus into it.
   * Back, Forward and the first load arrive as 'POP' and keep the position the browser restores.
   * 'instant' matters: the page scrolls smoothly by default, which would show the old position first.
   */
  useLayoutEffect(() => {
    if (navigationType === 'POP') return
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainContentRef.current?.focus({ preventScroll: true })
  }, [location.key, navigationType])

  // Separate from the effect above: the tab title must also be right on the first load and after Back or Forward.
  useEffect(() => {
    const sitePage = findSitePageForPath(location.pathname)
    document.title = sitePage ? `${sitePage.navigationLabel} | ${profile.fullName}` : DEFAULT_DOCUMENT_TITLE
  }, [location.pathname])

  // HashRouter owns the URL hash, so following "#main-content" as a normal link would open a route of that name.
  function moveFocusToMainContent(clickEvent: MouseEvent<HTMLAnchorElement>) {
    clickEvent.preventDefault()
    mainContentRef.current?.focus()
  }

  return (
    <>
      <DecorationErrorBoundary>
        <GlyphWall variant={glyphWallVariant} />
      </DecorationErrorBoundary>
      <div className="site-frame">
        <a className="skip-link" href="#main-content" onClick={moveFocusToMainContent}>
          Skip to content
        </a>
        <header className="site-header">
          <NavLink className="site-header__name" to="/">
            {profile.fullName}
          </NavLink>
          <nav className="site-header__navigation" aria-label="Main">
            <SitePageLinks listClassName="site-navigation" linkClassName="site-navigation__link" />
          </nav>
        </header>
        <main id="main-content" className="site-main" tabIndex={-1} ref={mainContentRef}>
          <Outlet context={glyphWallReviewContext} />
        </main>
        <footer className="site-footer">
          {/* On a phone the header scrolls away, so the end of a page needs its own way on to the other pages. */}
          <nav className="site-footer__page-navigation" aria-label="Footer">
            <SitePageLinks listClassName="site-footer__links" linkClassName="site-footer__link" />
          </nav>
          <div className="site-footer__meta">
            <span>{profile.fullName} · ePortfolio</span>
            <nav aria-label="Design review">
              <ul className="site-footer__links">
                <li>
                  <NavLink className="site-footer__link" to="/styleguide">
                    Styleguide
                  </NavLink>
                </li>
                <li>
                  <NavLink className="site-footer__link" to="/lab">
                    Lab
                  </NavLink>
                </li>
              </ul>
            </nav>
          </div>
        </footer>
      </div>
    </>
  )
}
