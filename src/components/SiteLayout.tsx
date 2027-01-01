import { useRef, useState, type MouseEvent } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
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

/** Shared frame for every route: glyph wall behind, navigation on top, page content in <main>. */
export function SiteLayout() {
  const [glyphWallVariant, setGlyphWallVariant] = useState(DEFAULT_GLYPH_WALL_VARIANT)
  const glyphWallReviewContext: GlyphWallReviewContext = { glyphWallVariant, setGlyphWallVariant }
  const mainContentRef = useRef<HTMLElement>(null)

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
          <nav aria-label="Main">
            <ul className="site-navigation">
              {SITE_PAGES.map((sitePage) => (
                <li key={sitePage.slug}>
                  <NavLink className="site-navigation__link" to={sitePage.routePath} end>
                    {sitePage.navigationLabel}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </header>
        <main id="main-content" className="site-main" tabIndex={-1} ref={mainContentRef}>
          <Outlet context={glyphWallReviewContext} />
        </main>
        <footer className="site-footer">
          <span>{profile.fullName} · ePortfolio</span>
          <nav aria-label="Design review">
            <ul className="site-footer__links">
              <li>
                <NavLink to="/styleguide">Styleguide</NavLink>
              </li>
              <li>
                <NavLink to="/lab">Lab</NavLink>
              </li>
            </ul>
          </nav>
        </footer>
      </div>
    </>
  )
}
