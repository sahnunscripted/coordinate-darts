// SPDX-License-Identifier: Apache-2.0

import { useId } from 'react';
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
import {
  IMAGE_LABELS,
  TRANSFORM_RANGE,
  TRIANGLE_LABELS,
  describePuzzle,
  interpolatePoint,
} from '../lib/transformations';

const ARROW_HALF = 6.5;
const LABEL_OFFSET = 22;
const SUCCESS_COLOR = BALLOON_COLORS.find((color) => color.name === 'emerald');

/** Pixel positions of a triangle's vertices plus outward-offset label anchors. */
function layoutTriangle(points, range) {
  const vertices = points.map(([x, y]) => toPlanePixel(x, y, range));
  const center = vertices.reduce(
    (acc, vertex) => ({
      x: acc.x + vertex.x / vertices.length,
      y: acc.y + vertex.y / vertices.length,
    }),
    { x: 0, y: 0 },
  );

  return vertices.map((vertex) => {
    const dx = vertex.x - center.x;
    const dy = vertex.y - center.y;
    const length = Math.hypot(dx, dy) || 1;
    return {
      x: vertex.x,
      y: vertex.y,
      labelX: vertex.x + (dx / length) * LABEL_OFFSET,
      labelY: vertex.y + (dy / length) * LABEL_OFFSET,
    };
  });
}

/**
 * One triangle on the plane. `variant` is "source", "target", "moving",
 * "moving is-correct" or "moving is-wrong"; colors and fills live in CSS.
 */
function TriangleShape({ points, range, variant, labels = null, className = '' }) {
  const vertices = layoutTriangle(points, range);
  return (
    <g
      className={`transform-shape transform-shape--${variant}${className ? ` ${className}` : ''}`}
      pointerEvents="none"
      aria-hidden="true"
    >
      <polygon points={vertices.map((vertex) => `${vertex.x},${vertex.y}`).join(' ')} />
      {vertices.map((vertex, index) => (
        <circle key={`dot-${index}`} cx={vertex.x} cy={vertex.y} r="5.2" />
      ))}
      {labels &&
        vertices.map((vertex, index) => (
          <text
            key={`label-${labels[index]}`}
            x={vertex.labelX}
            y={vertex.labelY}
            textAnchor="middle"
            dominantBaseline="central"
            className="transform-label"
          >
            {labels[index]}
          </text>
        ))}
    </g>
  );
}

/**
 * The coordinate plane for Transformation Wizard: grid, axes, ticks, the solid
 * source triangle, the dashed target outline, and — while a chosen
 * transformation plays out — the moving triangle partway along its path.
 */
export default function TransformPlane({ puzzle, moving, burst }) {
  const gradientId = `transform-plane-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const range = TRANSFORM_RANGE;
  const unit = cellSize(range);

  const center = PLOT.left + PLOT.size / 2;
  const middle = PLOT.top + PLOT.size / 2;

  const ticks = [];
  for (let value = -range; value <= range; value += 1) ticks.push(value);

  const movingPoints = moving
    ? puzzle.source.map((point) => interpolatePoint(moving.detail, point, moving.progress))
    : null;
  const movingVariant =
    moving?.state === 'correct'
      ? 'moving is-correct'
      : moving?.state === 'wrong'
        ? 'moving is-wrong'
        : 'moving';
  const targetSolved = moving?.state === 'correct';
  const burstPixel = burst ? toPlanePixel(burst.x, burst.y, range) : null;

  return (
    <svg
      className="plane transform-plane"
      viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
      role="img"
      aria-label={`Coordinate plane from ${formatNumber(-range)} to ${range} on both axes. ${describePuzzle(puzzle)}`}
    >
      <defs>
        <radialGradient id={gradientId} cx="50%" cy="46%" r="74%">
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
        fill={`url(#${gradientId})`}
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

        {/* X and Y axes through the origin (the centre of every transformation) */}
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
          className="tick-label tick-label--axis"
        >
          0
        </text>
        {ticks.map((value) => {
          if (value === 0) return null;
          return (
            <g key={`tick-${value}`}>
              <text
                x={center + value * unit}
                y={middle + 24}
                textAnchor="middle"
                className="tick-label tick-label--axis"
              >
                {formatNumber(value)}
              </text>
              <text
                x={center - 12}
                y={middle - value * unit}
                textAnchor="end"
                dominantBaseline="central"
                className="tick-label tick-label--axis"
              >
                {formatNumber(value)}
              </text>
            </g>
          );
        })}

        <circle cx={center} cy={middle} r="4" fill="#93d3ff" />
      </g>

      <TriangleShape
        points={puzzle.target}
        range={range}
        variant="target"
        labels={IMAGE_LABELS}
        className={targetSolved ? 'is-solved' : ''}
      />
      <TriangleShape points={puzzle.source} range={range} variant="source" labels={TRIANGLE_LABELS} />

      {movingPoints && <TriangleShape points={movingPoints} range={range} variant={movingVariant} />}

      {burstPixel && (
        <PopSvgAnimation
          key={`transform-burst-${burst.id}`}
          cx={burstPixel.x}
          cy={burstPixel.y}
          unit={unit}
          color={SUCCESS_COLOR}
        />
      )}
    </svg>
  );
}
