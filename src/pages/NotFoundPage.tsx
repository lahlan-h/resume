import { PixelButton } from '../components/PixelButton'
import { PixelCard } from '../components/PixelCard'

export function NotFoundPage() {
  return (
    <PixelCard as="section" className="stack">
      <h1>404</h1>
      <p>There is no page at this address.</p>
      <div>
        <PixelButton internalRoutePath="/">Back to About me</PixelButton>
      </div>
    </PixelCard>
  )
}
