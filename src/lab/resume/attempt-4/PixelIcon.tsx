import styles from './CharacterSheet.module.css'

/* Each string is one row of a 12 by 12 pixel grid; '#' is a filled pixel. */
const PIXEL_ICON_ROWS = {
  graduationCap: [
    '............',
    '.....##.....',
    '...######...',
    '.##########.',
    '############',
    '.##########.',
    '...######.#.',
    '..#..##..##.',
    '..###..####.',
    '..#######.#.',
    '...#####..#.',
    '............',
  ],
  toolbox: [
    '............',
    '...######...',
    '...#....#...',
    '############',
    '############',
    '#####..#####',
    '.....##.....',
    '#####..#####',
    '############',
    '############',
    '############',
    '............',
  ],
  logbook: [
    '............',
    '.##########.',
    '.#.########.',
    '.#.#....###.',
    '.#.########.',
    '.#.#......#.',
    '.#.########.',
    '.#.#....###.',
    '.#.########.',
    '.#.########.',
    '.##########.',
    '............',
  ],
  codeBrackets: [
    '............',
    '............',
    '...#....#...',
    '..##....##..',
    '.##..##..##.',
    '##...##...##',
    '##..##....##',
    '.##.##...##.',
    '..##....##..',
    '...#....#...',
    '............',
    '............',
  ],
}

export type PixelIconName = keyof typeof PIXEL_ICON_ROWS

export function PixelIcon({ iconName }: { iconName: PixelIconName }) {
  const filledPixelsPath = PIXEL_ICON_ROWS[iconName]
    .flatMap((row, rowIndex) =>
      [...row].map((pixel, columnIndex) => (pixel === '#' ? `M${columnIndex} ${rowIndex}h1v1h-1z` : '')),
    )
    .join('')
  return (
    <svg className={styles.icon} viewBox="0 0 12 12" shapeRendering="crispEdges" aria-hidden="true">
      <path d={filledPixelsPath} fill="currentColor" />
    </svg>
  )
}
