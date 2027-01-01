import type { ReactNode } from 'react'

function SectionMarkerIcon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 12 12" width="24" height="24" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
      {children}
    </svg>
  )
}

export function PhotosIcon() {
  return (
    <SectionMarkerIcon>
      <path fillRule="evenodd" d="M0 1h12v10H0zM1 2v8h10V2z" />
      <path d="M8 3h2v2H8zM2 9V7h1V6h1V5h1v1h1v1h1v1h1V7h1v1h1v1z" />
    </SectionMarkerIcon>
  )
}

export function ReferencesIcon() {
  return (
    <SectionMarkerIcon>
      <path fillRule="evenodd" d="M1 0h10v12H1zM2 1v10h8V1z" />
      <path d="M3 3h6v1H3zM4 5h5v1H4zM3 8h6v1H3z" />
    </SectionMarkerIcon>
  )
}
