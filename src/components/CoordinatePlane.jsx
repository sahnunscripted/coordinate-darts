// SPDX-License-Identifier: Apache-2.0

import Balloon from './Balloon';
import Dart from './Dart';
import PlaneBackdrop from './PlaneBackdrop';
import PopSvgAnimation from './PopSvgAnimation';
import { BALLOON_COLORS } from '../lib/constants';
import { formatNumber } from '../lib/game';
import { VIEW_SIZE, cellSize, toPlanePixel } from '../lib/geometry';

/**
 * The SVG coordinate plane: shared grid, axes and along-axis tick labels, plus
 * the game pieces (balloon, pop burst, dart) layered on top at their grid
 * intersections. Coordinates are typed into CoordinateEntry; the plane itself
 * is not clickable, so reading the grid is part of the game.
 */
export default function CoordinatePlane({ range, balloon, dart, burst }) {
  const unit = cellSize(range);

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
      <PlaneBackdrop range={range} />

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
