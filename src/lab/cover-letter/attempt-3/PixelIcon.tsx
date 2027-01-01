const PIXEL_ICON_PATHS = {
  plus: 'M4 0h2v4h4v2H6v4H4V6H0V4h4z',
  minus: 'M0 4h10v2H0z',
  arrowDown: 'M3 0h4v5h3v1H9v1H8v1H7v1H6v1H4V9H3V8H2V7H1V6H0V5h3z',
  arrowUp: 'M3 10h4V5h3V4H9V3H8V2H7V1H6V0H4v1H3v1H2v1H1v1H0v1h3z',
}

export function PixelIcon({ iconName }: { iconName: keyof typeof PIXEL_ICON_PATHS }) {
  return (
    <svg width="20" height="20" viewBox="0 0 10 10" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d={PIXEL_ICON_PATHS[iconName]} />
    </svg>
  )
}
