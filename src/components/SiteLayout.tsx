import { NavLink, Outlet } from 'react-router-dom'
import { profile } from '../content/profile'
import { SITE_PAGES } from '../sitePages'
import { GlyphWall } from './GlyphWall'

/** Shared frame for every route: glyph wall behind, navigation on top, page content in <main>. */
export function SiteLayout() {
  return (
    <>
      <GlyphWall />
      <div className="site-frame">
        <a className="skip-link" href="#main-content">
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
        <main id="main-content" className="site-main" tabIndex={-1}>
          <Outlet />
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
