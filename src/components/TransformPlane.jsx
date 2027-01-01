// SPDX-License-Identifier: Apache-2.0

import PlaneBackdrop from './PlaneBackdrop';
import PlottedTriangle from './PlottedTriangle';
import PopSvgAnimation from './PopSvgAnimation';
import { BALLOON_COLORS } from '../lib/constants';
import { formatNumber } from '../lib/game';
import { VIEW_SIZE, cellSize, toPlanePixel } from '../lib/geometry';
import {
  IMAGE_LABELS,
  TRANSFORM_RANGE,
  TRIANGLE_LABELS,
  describePuzzle,
  interpolatePoint,
} from '../lib/transformations';

const SUCCESS_COLOR = BALLOON_COLORS.find((color) => color.name === 'emerald');

/**
 * The coordinate plane for Transformation Wizard: the shared grid and axis
 * labels, the solid source triangle, the dashed target outline, and — while a
 * chosen transformation plays out — the moving triangle partway along its
 * path, plus an emerald pop burst when the transformation completes.
 */
export default function TransformPlane({ puzzle, moving, burst }) {
  const range = TRANSFORM_RANGE;
  const unit = cellSize(range);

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
      <PlaneBackdrop range={range} />

      <PlottedTriangle
        points={puzzle.target}
        range={range}
        variant="target"
        labels={IMAGE_LABELS}
        className={targetSolved ? 'is-solved' : ''}
      />
      <PlottedTriangle
        points={puzzle.source}
        range={range}
        variant="source"
        labels={TRIANGLE_LABELS}
      />

      {movingPoints && (
        <PlottedTriangle points={movingPoints} range={range} variant={movingVariant} />
      )}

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
