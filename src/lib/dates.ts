/** A calendar month written as 'YYYY-MM', for example '2026-01'. */
export type YearMonth = `${number}-${number}`

const SHORT_MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function parseYearMonth(yearMonth: YearMonth): { year: number; monthIndex: number } {
  const [year, month] = yearMonth.split('-').map(Number)
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error(`Invalid YearMonth "${yearMonth}": expected 'YYYY-MM'`)
  }
  return { year, monthIndex: month - 1 }
}

export function yearOf(yearMonth: YearMonth): number {
  return parseYearMonth(yearMonth).year
}

/** '2026-01' -> 'Jan 2026' */
export function formatYearMonth(yearMonth: YearMonth): string {
  const { year, monthIndex } = parseYearMonth(yearMonth)
  return `${SHORT_MONTH_NAMES[monthIndex]} ${year}`
}

/** ('2026-01', '2026-07') -> 'Jan 2026 – Jul 2026'. A missing end means the item is ongoing. */
export function formatDateRange(startYearMonth: YearMonth, endYearMonth?: YearMonth): string {
  return `${formatYearMonth(startYearMonth)} – ${endYearMonth ? formatYearMonth(endYearMonth) : 'Present'}`
}
