// SPDX-License-Identifier: Apache-2.0

import Balloon from './Balloon';
import Dart from './Dart';
import PopSvgAnimation from './PopSvgAnimation';
import { BALLOON_COLORS } from '../lib/constants';
import { formatNumber } from '../lib/game';
import {
  PLOT,
  PLOT_BOTTOM,
  PLOT_RIGHT,
  VIEW_SIZE,
  cellSize,
  toPlanePixel,
} from '../lib/geometry';

const ARROW_HALF = 6.5;

/**
 * The SVG coordinate plane: grid lines, bold X/Y axes with arrowheads and
 * labels, tick labels from -range..range on both axes, and the game pieces
 * (balloon, pop burst, dart) layered on top at their grid intersections.
 * Coordinates are typed into CoordinateEntry; the plane itself is not
 * clickable, so reading the grid is part of the game.
 */
export default function CoordinatePlane({ range, balloon, dart, burst }) {
  const unit = cellSize(range);
  const dense = range > 5;

  // SVG pixels of x = 0 and y = 0.
  const center = PLOT.left + PLOT.size / 2;
  const middle = PLOT.top + PLOT.size / 2;

  const ticks = [];
  for (let value = -range; value <= range; value += 1) ticks.push(value);

  const balloonPixel = balloon ? toPlanePixel(balloon.x, balloon.y, range) : null;
  const burstPixel = burst ? toPlanePixel(burst.x, burst.y, range) : null;
  const dartPixel = dart ? toPlanePixel(dart.x, dart.y, range) : null;

  return (
    <svg
      className="plane"
      viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
      role="img"
      aria-label={`Coordinate plane from ${formatNumber(-range)} to ${range} on both axes.`}
    >
      <defs>
        <radialGradient id="plane-surface" cx="50%" cy="46%" r="74%">
          <stop offset="0%" stopColor="#182d53" />
          <stop offset="55%" stopColor="#0f2040" />
          <stop offset="100%" stopColor="#0a162c" />
        </radialGradient>
      </defs>

      <rect
        x={PLOT.left}
        y={PLOT.top}
        width={PLOT.size}
        height={PLOT.size}
        rx="10"
        fill="url(#plane-surface)"
        stroke="rgba(126, 178, 255, 0.3)"
        strokeWidth="1.5"
      />

      <g pointerEvents="none">
        {ticks.map((value) => {
          if (value === 0) return null;
          const major = value % 5 === 0;
          return (
            <g key={`grid-${value}`}>
              <line
                x1={center + value * unit}
                y1={PLOT.top}
                x2={center + value * unit}
                y2={PLOT_BOTTOM}
                className={`grid-line${major ? ' grid-line--major' : ''}`}
              />
              <line
                x1={PLOT.left}
                y1={middle - value * unit}
                x2={PLOT_RIGHT}
                y2={middle - value * unit}
                className={`grid-line${major ? ' grid-line--major' : ''}`}
              />
            </g>
          );
        })}

        {/* X and Y axes through the origin */}
        <line
          x1={PLOT.left - 20}
          y1={middle}
          x2={PLOT_RIGHT + 20}
          y2={middle}
          className="axis-line"
        />
        <line
          x1={center}
          y1={PLOT_BOTTOM + 20}
          x2={center}
          y2={PLOT.top - 20}
          className="axis-line"
        />
        <polygon
          points={`${PLOT_RIGHT + 34},${middle} ${PLOT_RIGHT + 20},${middle - ARROW_HALF} ${
            PLOT_RIGHT + 20
          },${middle + ARROW_HALF}`}
          className="axis-arrow"
        />
        <polygon
          points={`${center},${PLOT.top - 34} ${center - ARROW_HALF},${PLOT.top - 20} ${
            center + ARROW_HALF
          },${PLOT.top - 20}`}
          className="axis-arrow"
        />
        {/* Axis names like a textbook plane: x at the right end of the
            x-axis, y at the top of the y-axis. */}
        <text x={PLOT_RIGHT + 50} y={middle - 16} textAnchor="middle" className="axis-title">
          x
        </text>
        <text x={center + 22} y={PLOT.top - 44} textAnchor="start" className="axis-title">
          y
        </text>

        {/* Tick numbers run right along the axes through the origin. */}
        <text
          x={center - 6}
          y={middle + 21}
          textAnchor="end"
          className={`tick-label tick-label--axis${dense ? ' tick-label--dense' : ''}`}
        >
          0
        </text>
        {ticks.map((value) => {
          if (value === 0) return null;
          // Little squares has 21 grid lines per axis; every other label is
          // enough to read the plane and keeps the labels near the origin
          // from crowding each other.
          const hideOdd = dense && value % 2 !== 0;
          const classes = `tick-label tick-label--axis${dense ? ' tick-label--dense' : ''}${
            hideOdd ? ' tick-label--odd' : ''
          }`;
          return (
            <g key={`tick-${value}`}>
              <text
                x={center + value * unit}
                y={middle + 24}
                textAnchor="middle"
                className={classes}
              >
                {formatNumber(value)}
              </text>
              <text
                x={center - 12}
                y={middle - value * unit}
                textAnchor="end"
                dominantBaseline="central"
                className={classes}
              >
                {formatNumber(value)}
              </text>
            </g>
          );
        })}

        <circle cx={center} cy={middle} r="4" fill="#93d3ff" />
      </g>

      {/* Keys are prefixed per piece type: balloon, burst and dart ids come
          from independent counters and would otherwise collide inside this
          children list, which makes React skip unmounting a popped burst. */}
      {balloon && balloonPixel && (
        <Balloon
          key={`balloon-${balloon.id}`}
          cx={balloonPixel.x}
          cy={balloonPixel.y}
          unit={unit}
          color={BALLOON_COLORS[balloon.colorIndex]}
        />
      )}

      {burst && burstPixel && (
        <PopSvgAnimation
          key={`burst-${burst.id}`}
          cx={burstPixel.x}
          cy={burstPixel.y}
          unit={unit}
          color={BALLOON_COLORS[burst.colorIndex]}
        />
      )}

      {dart && dartPixel && (
        <Dart
          key={`dart-${dart.id}`}
          cx={dartPixel.x}
          cy={dartPixel.y}
          durationMs={dart.durationMs}
        />
      )}
    </svg>
  );
}
