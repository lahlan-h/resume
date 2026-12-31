import { PixelButton } from '../components/PixelButton'
import { PixelCard } from '../components/PixelCard'
import type { SITE_PAGES } from '../sitePages'

/** Stand-in for a real page until one of its lab attempts is approved and moved here. */
export function PagePendingNotice({ sitePage }: { sitePage: (typeof SITE_PAGES)[number] }) {
  return (
    <PixelCard as="section" className="stack">
      <h1>{sitePage.navigationLabel}</h1>
      <p>This page is still being designed. Its attempts are in the lab.</p>
      <div>
        <PixelButton internalRoutePath="/lab">Open the lab</PixelButton>
      </div>
    </PixelCard>
  )
}
