import styles from './pixelIcons.module.css'

export function PixelArrowIcon({ direction }: { direction: 'up' | 'down' }) {
  return (
    <svg
      className={`${styles.arrowIcon} ${direction === 'up' ? styles.arrowIconUp : ''}`}
      viewBox="0 0 7 7"
      shapeRendering="crispEdges"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M2 0h3v3h2v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h-1v-1h2z" />
    </svg>
  )
}

export function FinishFlagIcon() {
  return (
    <svg className={styles.railIcon} viewBox="0 0 12 12" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d="M1 0h1v12h-1zM2 0h10v1h-10zM2 7h10v1h-10zM11 1h1v6h-1zM2 1h2v2h-2zM6 1h2v2h-2zM4 3h2v2h-2zM8 3h3v2h-3zM2 5h2v2h-2zM6 5h2v2h-2z" />
    </svg>
  )
}

export function PhotoIcon() {
  return (
    <svg className={styles.railIcon} viewBox="0 0 12 12" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d="M0 1h12v1h-12zM0 10h12v1h-12zM0 2h1v8h-1zM11 2h1v8h-1zM8 3h2v2h-2zM4 5h1v1h1v1h1v1h1v-1h1v1h1v1h-8v-2h1v-1h1z" />
    </svg>
  )
}
