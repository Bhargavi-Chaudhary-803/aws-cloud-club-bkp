import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * The AWS SBG chip logo is a 9 x 9 pixel grid.
 * Each entry is a row (top to bottom); the numbers are the filled columns.
 */
const ROWS: number[][] = [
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

const GRID = 9;
const CELL = 10; // viewBox units per pixel
const SIZE = GRID * CELL;
const PURPLE = '#9b3cff';

const ROW_TIME = 0.17; // seconds the laser spends on each row
const SCAN_SHARE = 0.84; // share of a row spent scanning (the rest is the drop to the next row)

/** Seconds the laser needs to finish the whole logo. */
export const LASER_BUILD_DURATION = ROWS.length * ROW_TIME;

type Cell = { r: number; c: number; delay: number; angle: number };

function buildCells(): Cell[] {
  const cells: Cell[] = [];
  ROWS.forEach((cols, r) => {
    const leftToRight = r % 2 === 0; // the laser snakes down the grid
    cols.forEach((c) => {
      const progress = (leftToRight ? c + 0.5 : GRID - c - 0.5) / GRID;
      const delay = r * ROW_TIME + progress * SCAN_SHARE * ROW_TIME;
      cells.push({ r, c, delay, angle: (cells.length * 137.5) % 360 });
    });
  });
  return cells;
}

/** Keyframes that make the laser head go left-right, drop, right-left, drop... */
function buildLaserPath() {
  const xs: number[] = [];
  const ys: number[] = [];
  const times: number[] = [];
  const opacity: number[] = [];

  ROWS.forEach((_, r) => {
    const leftToRight = r % 2 === 0;
    const cy = r * CELL + CELL / 2;
    xs.push(leftToRight ? -4 : SIZE + 4, leftToRight ? SIZE + 4 : -4);
    ys.push(cy, cy);
    times.push(
      (r * ROW_TIME) / LASER_BUILD_DURATION,
      (r * ROW_TIME + SCAN_SHARE * ROW_TIME) / LASER_BUILD_DURATION
    );
    opacity.push(1, 1);
  });

  // Park and fade at the end
  xs.push(xs[xs.length - 1]);
  ys.push(ys[ys.length - 1]);
  times.push(1);
  opacity.push(0);

  return { xs, ys, times, opacity };
}

export default function LaserLogoBuild({ className = '' }: { className?: string }) {
  const reduceMotion = !!useReducedMotion();
  const cells = useMemo(buildCells, []);
  const laser = useMemo(buildLaserPath, []);
  const T = LASER_BUILD_DURATION;

  return (
    <motion.svg
      viewBox={`-8 -8 ${SIZE + 16} ${SIZE + 16}`}
      role="img"
      aria-label="AWS Student Builder Group logo"
      className={className}
      style={{ overflow: 'visible' }}
      animate={
        reduceMotion
          ? undefined
          : {
              scale: [1, 1, 1.06, 1],
              filter: ['brightness(1)', 'brightness(1)', 'brightness(1.5)', 'brightness(1)'],
            }
      }
      transition={{ duration: T + 0.7, times: [0, T / (T + 0.7), (T + 0.2) / (T + 0.7), 1], ease: 'easeOut' }}
    >
      <defs>
        <radialGradient id="laser-glow">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="25%" stopColor="#e9d5ff" stopOpacity="0.9" />
          <stop offset="60%" stopColor={PURPLE} stopOpacity="0.35" />
          <stop offset="100%" stopColor={PURPLE} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="laser-scan" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor={PURPLE} stopOpacity="0" />
          <stop offset="50%" stopColor={PURPLE} stopOpacity="0.6" />
          <stop offset="100%" stopColor={PURPLE} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Blueprint: faint outline of every pixel, so the laser has something to fill in */}
      <g fill="none" stroke="rgba(250,248,245,0.14)" strokeWidth="0.35">
        {cells.map((cell) => (
          <rect key={`g-${cell.r}-${cell.c}`} x={cell.c * CELL} y={cell.r * CELL} width={CELL} height={CELL} />
        ))}
      </g>

      {/* Pixels ignite white-hot, then cool to brand purple */}
      <g style={{ filter: 'drop-shadow(0 0 5px rgba(155,60,255,0.6))' }} shapeRendering="crispEdges">
        {cells.map((cell) => (
          <motion.rect
            key={`p-${cell.r}-${cell.c}`}
            x={cell.c * CELL}
            y={cell.r * CELL}
            width={CELL + 0.05}
            height={CELL + 0.05}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            initial={reduceMotion ? false : { opacity: 0, scale: 1.4, fill: '#ffffff' }}
            animate={{ opacity: 1, scale: 1, fill: PURPLE }}
            transition={{
              delay: reduceMotion ? 0 : cell.delay,
              duration: 0.45,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        ))}
      </g>

      {!reduceMotion && (
        <>
          {/* Sparks thrown off where the laser hits */}
          {cells.map((cell) => {
            const rad = (cell.angle * Math.PI) / 180;
            return (
              <motion.circle
                key={`s-${cell.r}-${cell.c}`}
                cx={cell.c * CELL + CELL / 2}
                cy={cell.r * CELL + CELL / 2}
                r={0.8}
                fill="#e9d5ff"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: [0, Math.cos(rad) * 11],
                  y: [0, Math.sin(rad) * 11 - 3],
                }}
                transition={{ delay: cell.delay, duration: 0.5, ease: 'easeOut' }}
              />
            );
          })}

          {/* Scan line trailing the laser */}
          <motion.rect
            x={-8}
            width={SIZE + 16}
            height={0.7}
            fill="url(#laser-scan)"
            initial={{ opacity: 0 }}
            animate={{ y: laser.ys.map((y) => y - 0.35), opacity: laser.opacity }}
            transition={{ duration: T, times: laser.times, ease: 'linear' }}
          />

          {/* Laser head */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={{ x: laser.xs, y: laser.ys, opacity: laser.opacity }}
            transition={{ duration: T, times: laser.times, ease: 'linear' }}
          >
            <circle r={11} fill="url(#laser-glow)" />
            <circle r={1.8} fill="#ffffff" />
          </motion.g>

          {/* Shockwave when the last pixel lands */}
          <motion.rect
            x={0}
            y={0}
            width={SIZE}
            height={SIZE}
            fill="none"
            stroke={PURPLE}
            strokeWidth={0.8}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: [0, 0.8, 0], scale: [1, 1.35] }}
            transition={{ delay: T + 0.05, duration: 0.8, ease: 'easeOut' }}
          />
        </>
      )}
    </motion.svg>
  );
}