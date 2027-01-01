import type { TimelineEntryType } from '../../../content/types'

/* 12 by 12 bitmaps: '#' is a filled pixel. */
const ENTRY_TYPE_BITMAPS: Record<TimelineEntryType, string[]> = {
  // Hammer
  project: [
    '............',
    '.########...',
    '.#########..',
    '.##########.',
    '.########...',
    '....##......',
    '....##......',
    '....##......',
    '....##......',
    '....##......',
    '....##......',
    '............',
  ],
  // Briefcase
  experience: [
    '............',
    '....####....',
    '....#..#....',
    '.##########.',
    '.##########.',
    '.##########.',
    '.####..####.',
    '.....##.....',
    '.####..####.',
    '.##########.',
    '.##########.',
    '............',
  ],
  // Die
  random: [
    '............',
    '.##########.',
    '.#..####..#.',
    '.#..####..#.',
    '.##########.',
    '.####..####.',
    '.####..####.',
    '.##########.',
    '.#..####..#.',
    '.#..####..#.',
    '.##########.',
    '............',
  ],
}

const YEAR_MARKER_DIAMETER_IN_PIXELS = 22

function bitmapToSvgPath(bitmapRows: string[]): string {
  return bitmapRows
    .flatMap((row, rowIndex) =>
      [...row.matchAll(/#+/g)].map((run) => `M${run.index} ${rowIndex}h${run[0].length}v1h-${run[0].length}z`),
    )
    .join('')
}

/** A stepped circle centred in the year marker's pixel grid. */
function pixelDiscToSvgPath(radiusInPixels: number): string {
  const centre = YEAR_MARKER_DIAMETER_IN_PIXELS / 2
  const isInsideDisc = (column: number, row: number) =>
    Math.hypot(column + 0.5 - centre, row + 0.5 - centre) <= radiusInPixels
  const pixelIndexes = Array.from({ length: YEAR_MARKER_DIAMETER_IN_PIXELS }, (_, index) => index)
  return bitmapToSvgPath(
    pixelIndexes.map((row) => pixelIndexes.map((column) => (isInsideDisc(column, row) ? '#' : '.')).join('')),
  )
}

const ENTRY_TYPE_ICON_PATHS: Record<TimelineEntryType, string> = {
  project: bitmapToSvgPath(ENTRY_TYPE_BITMAPS.project),
  experience: bitmapToSvgPath(ENTRY_TYPE_BITMAPS.experience),
  random: bitmapToSvgPath(ENTRY_TYPE_BITMAPS.random),
}

const YEAR_MARKER_RIM_PATH = pixelDiscToSvgPath(11)
const YEAR_MARKER_RING_PATH = pixelDiscToSvgPath(10)
const YEAR_MARKER_FACE_PATH = pixelDiscToSvgPath(9)

export function EntryTypeIcon({ entryType }: { entryType: TimelineEntryType }) {
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" fill="currentColor" aria-hidden="true">
      <path d={ENTRY_TYPE_ICON_PATHS[entryType]} />
    </svg>
  )
}

/** currentColor paints the outer rim; the inner ring is only coloured for years that have entries. */
export function YearMarkerDisc({ hasEntries }: { hasEntries: boolean }) {
  return (
    <svg
      viewBox={`0 0 ${YEAR_MARKER_DIAMETER_IN_PIXELS} ${YEAR_MARKER_DIAMETER_IN_PIXELS}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d={YEAR_MARKER_RIM_PATH} fill="currentColor" />
      <path d={YEAR_MARKER_RING_PATH} fill={hasEntries ? 'var(--color-accent-amber)' : 'var(--color-surface)'} />
      <path d={YEAR_MARKER_FACE_PATH} fill="var(--color-surface)" />
    </svg>
  )
}
