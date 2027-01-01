import styles from './StageNumeral.module.css'

/** The large numeral with one small square per stage, filled up to this one. Decorative. */
export function StageNumeral({ stageNumber, stageCount }: { stageNumber: number; stageCount: number }) {
  return (
    <div className={styles.numeralWithProgress}>
      <span className={styles.numeral}>{stageNumber}</span>
      <span className={styles.progress}>
        {Array.from({ length: stageCount }, (_, squareIndex) => (
          <span key={squareIndex} className={squareIndex < stageNumber ? styles.reachedSquare : styles.upcomingSquare} />
        ))}
      </span>
    </div>
  )
}
