import type { TimelineEntryType } from '../../../content/types'

/* Each icon is a 12 by 12 bitmap: '#' is a filled pixel. */
const ICON_BITMAPS: Record<TimelineEntryType, string[]> = {
  /* Angle brackets around a slash */
  project: [
    '............',
    '.......##...',
    '.......##...',
    '..#...##.#..',
    '.##...##.##.',
    '##....#...##',
    '##...##...##',
    '.##..#...##.',
    '..#.##...#..',
    '....##......',
    '...##.......',
    '............',
  ],
  /* Briefcase */
  experience: [
    '............',
    '...######...',
    '...#....#...',
    '############',
    '############',
    '############',
    '.....##.....',
    '####.##.####',
    '############',
    '############',
    '############',
    '............',
  ],
  /* Four-pointed spark */
  random: [
    '.....##.....',
    '.....##.....',
    '.....##.....',
    '....####....',
    '...######...',
    '############',
    '############',
    '...######...',
    '....####....',
    '.....##.....',
    '.....##.....',
    '.....##.....',
  ],
}

export function EntryTypeIcon({ entryType }: { entryType: TimelineEntryType }) {
  const filledPixelsPath = ICON_BITMAPS[entryType]
    .flatMap((row, rowIndex) =>
      [...row].map((pixel, columnIndex) => (pixel === '#' ? `M${columnIndex} ${rowIndex}h1v1h-1z` : '')),
    )
    .join('')
  return (
    <svg viewBox="0 0 12 12" width="24" height="24" shapeRendering="crispEdges" aria-hidden="true">
      <path d={filledPixelsPath} fill="currentColor" />
    </svg>
  )
}
