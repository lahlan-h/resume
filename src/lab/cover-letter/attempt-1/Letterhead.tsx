import { profile } from '../../../content/profile'
import styles from './LetterSheet.module.css'

function PixelEnvelopeIcon() {
  return (
    <svg className={styles.envelopeIcon} viewBox="0 0 16 12" shapeRendering="crispEdges" aria-hidden="true">
      <path
        fill="currentColor"
        d="M0 0h16v12H0zM1 1v10h14V1zM1 2h1v1H1zM2 3h1v1H2zM3 4h1v1H3zM4 5h1v1H4zM5 6h1v1H5zM6 7h4v1H6zM10 6h1v1h-1zM11 5h1v1h-1zM12 4h1v1h-1zM13 3h1v1h-1zM14 2h1v1h-1z"
        fillRule="evenodd"
      />
    </svg>
  )
}

export function Letterhead() {
  return (
    <header className={styles.letterhead}>
      <div className={styles.letterheadText}>
        <p className={styles.letterheadName}>{profile.fullName}</p>
        <h1 className={styles.pageTitle}>Cover letter</h1>
      </div>
      <PixelEnvelopeIcon />
    </header>
  )
}
