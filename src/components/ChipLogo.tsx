/**
 * Static version of the AWS SBG chip logo (9 x 9 pixel grid).
 * Shares its geometry and viewBox with LaserLogoBuild, so the preloader's
 * finished logo and the hero logo line up exactly.
 */

/** Each entry is a row (top to bottom); the numbers are the filled columns. */
export const CHIP_ROWS: number[][] = [
  [2, 4, 6],
  [2, 3, 4, 5, 6],
  [0, 1, 7, 8],
  [1, 7],
  [0, 1, 7, 8],
  [1, 7],
  [0, 1, 7, 8],
  [2, 3, 4, 5, 6],
  [2, 4, 6],
];

export const CHIP_GRID = 9;
export const CHIP_CELL = 10; // viewBox units per pixel
export const CHIP_SIZE = CHIP_GRID * CHIP_CELL;
export const CHIP_PURPLE = '#9b3cff';

export default function ChipLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox={`-8 -8 ${CHIP_SIZE + 16} ${CHIP_SIZE + 16}`}
      role="img"
      aria-label="AWS Student Builder Group logo"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        fill={CHIP_PURPLE}
        shapeRendering="crispEdges"
        className="transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(155,92,255,0.7)]"
      >
        {CHIP_ROWS.flatMap((cols, r) =>
          cols.map((c) => (
            <rect
              key={`${r}-${c}`}
              x={c * CHIP_CELL}
              y={r * CHIP_CELL}
              width={CHIP_CELL + 0.05}
              height={CHIP_CELL + 0.05}
            />
          ))
        )}
      </g>
    </svg>
  );
}