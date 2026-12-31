import { Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { labAttempts } from '../lab/labAttempts'
import { NotFoundPage } from './NotFoundPage'

export function LabAttemptPage() {
  const { pageSlug, attemptNumber } = useParams()
  const labAttempt = labAttempts.find(
    (candidate) => candidate.pageSlug === pageSlug && candidate.attemptNumber === Number(attemptNumber),
  )
  if (!labAttempt) return <NotFoundPage />
  return (
    <Suspense fallback={<p className="mono-label">Loading attempt…</p>}>
      <labAttempt.PageComponent />
    </Suspense>
  )
}
