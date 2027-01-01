import { Link } from 'react-router-dom'
import { PixelCard } from '../components/PixelCard'
import { labAttempts } from '../lab/labAttempts'
import { SITE_PAGES } from '../sitePages'

/** Every attempt still in the lab, grouped by the page it is an attempt at. Order is attempt number only. */
export function LabIndexPage() {
  return (
    <div className="stack stack--loose">
      <header className="stack">
        <h1>Lab</h1>
        <p>The design attempts that were not chosen. Attempt 1 of each page was chosen and is now the real page.</p>
      </header>
      {SITE_PAGES.map((sitePage) => {
        const attemptsForPage = labAttempts.filter((labAttempt) => labAttempt.pageSlug === sitePage.slug)
        return (
          <section key={sitePage.slug} className="stack" aria-labelledby={`lab-${sitePage.slug}`}>
            <h2 id={`lab-${sitePage.slug}`}>{sitePage.navigationLabel}</h2>
            <ul className="card-grid">
              {attemptsForPage.map((labAttempt) => (
                <PixelCard as="li" key={labAttempt.routePath} className="stack">
                  <span className="mono-label">{labAttempt.routePath}</span>
                  <h3>
                    <Link to={labAttempt.routePath}>
                      {labAttempt.attemptNumber}. {labAttempt.meta.directionName}
                    </Link>
                  </h3>
                  <p>{labAttempt.meta.description}</p>
                </PixelCard>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
