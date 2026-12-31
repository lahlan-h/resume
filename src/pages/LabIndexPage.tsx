import { Link } from 'react-router-dom'
import { PixelCard } from '../components/PixelCard'
import { Placeholder } from '../components/Placeholder'
import { labAttempts } from '../lab/labAttempts'
import { SITE_PAGES } from '../sitePages'

/** Every lab attempt, grouped by the page it is an attempt at. Order is attempt number only. */
export function LabIndexPage() {
  return (
    <div className="stack stack--loose">
      <header className="stack">
        <h1>Lab</h1>
        <p>Design attempts for each page. Nothing here is final until it is moved to the real route.</p>
      </header>
      {SITE_PAGES.map((sitePage) => {
        const attemptsForPage = labAttempts.filter((labAttempt) => labAttempt.pageSlug === sitePage.slug)
        return (
          <section key={sitePage.slug} className="stack" aria-labelledby={`lab-${sitePage.slug}`}>
            <h2 id={`lab-${sitePage.slug}`}>{sitePage.navigationLabel}</h2>
            {attemptsForPage.length === 0 ? (
              <Placeholder label="No attempts yet" prompt={`Attempts for this page will appear at /lab/${sitePage.slug}/1 onwards.`} />
            ) : (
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
            )}
          </section>
        )
      })}
    </div>
  )
}
