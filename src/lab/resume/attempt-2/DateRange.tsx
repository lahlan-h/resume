import { formatDateRange, type YearMonth } from '../../../lib/dates'
import styles from './SidebarSplit.module.css'

export function DateRange({ startDate, endDate }: { startDate: YearMonth; endDate?: YearMonth }) {
  return (
    <time className={styles.dateRange} dateTime={startDate}>
      {formatDateRange(startDate, endDate)}
    </time>
  )
}
