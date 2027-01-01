/* '#' is a filled pixel, '.' is empty. Every row of an icon has the same length. */
const PIXEL_ICON_ROWS = {
  project: ['........', '..#..#..', '.#....#.', '#......#', '#......#', '.#....#.', '..#..#..', '........'],
  experience: ['..####..', '..#..#..', '########', '#......#', '###..###', '#.####.#', '#......#', '########'],
  random: ['...##...', '...##...', '#..##..#', '.######.', '.######.', '#..##..#', '...##...', '...##...'],
  profile: ['..####..', '..####..', '..####..', '...##...', '.######.', '########', '########', '########'],
  document: ['#####...', '#...##..', '#...###.', '#.....#.', '#.###.#.', '#.....#.', '#.###.#.', '#######.'],
  minimise: ['........', '........', '........', '........', '........', '.######.', '.######.', '........'],
  maximise: ['........', '.######.', '.######.', '.#....#.', '.#....#.', '.#....#.', '.######.', '........'],
  close: ['........', '.#....#.', '..#..#..', '...##...', '...##...', '..#..#..', '.#....#.', '........'],
}

export type PixelIconName = keyof typeof PIXEL_ICON_ROWS

export function PixelIcon({ iconName, className }: { iconName: PixelIconName; className?: string }) {
  const iconRows = PIXEL_ICON_ROWS[iconName]
  const filledPixelsPath = iconRows
    .flatMap((iconRow, rowIndex) =>
      [...iconRow].map((pixel, columnIndex) => (pixel === '#' ? `M${columnIndex} ${rowIndex}h1v1h-1z` : '')),
    )
    .join('')
  return (
    <svg
      className={className}
      viewBox={`0 0 ${iconRows[0].length} ${iconRows.length}`}
      width="16"
      height="16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <path d={filledPixelsPath} fill="currentColor" />
    </svg>
  )
}
