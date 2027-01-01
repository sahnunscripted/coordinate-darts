// SPDX-License-Identifier: Apache-2.0

import PlaneBackdrop from './PlaneBackdrop';
import PlottedTriangle from './PlottedTriangle';
import { formatNumber, formatPoint } from '../lib/game';
import { VIEW_SIZE, toPlanePixel } from '../lib/geometry';
import { IMAGE_LABELS, TRIANGLE_LABELS } from '../lib/transformations';

const LABEL_DX = 18;
const LABEL_DY = -16;

/** Dots and labels for whichever vertices have been entered so far. */
function PartialPoints({ points, labels, variant, range }) {
  return (
    <g
      className={`transform-shape transform-shape--${variant}`}
      pointerEvents="none"
      aria-hidden="true"
    >
      {points.map((point, index) => {
        if (!point) return null;
        const pixel = toPlanePixel(point[0], point[1], range);
        return (
          <g key={`point-${labels[index]}`}>
            <circle cx={pixel.x} cy={pixel.y} r="5.2" />
            <text
              x={pixel.x + LABEL_DX}
              y={pixel.y + LABEL_DY}
              textAnchor="middle"
              dominantBaseline="central"
              className="transform-label"
            >
              {labels[index]}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function describePlot(points, labels, name) {
  const listed = points
    .map((point, index) =>
      point ? `${labels[index]} at ${formatPoint(point[0], point[1])}` : null,
    )
    .filter(Boolean);
  return listed.length ? `${name}: ${listed.join(', ')}.` : `${name}: no points plotted yet.`;
}

/**
 * Practice-set plane: the shared grid and axis labels plus whatever the
 * student has entered so far for triangle ABC (solid blue) and its image
 * A′B′C′ (dashed amber; turns solid green when the check passes).
 */
export default function PracticePlane({ range, abc, image, correct }) {
  const abcComplete = abc.every(Boolean);
  const imageComplete = image.every(Boolean);
  const description =
    `${describePlot(abc, TRIANGLE_LABELS, 'Triangle ABC')} ` +
    `${describePlot(image, IMAGE_LABELS, 'Triangle A′B′C′')}`;

  return (
    <svg
      className="plane practice-plane"
      viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
      role="img"
      aria-label={`Coordinate plane from ${formatNumber(-range)} to ${range} on both axes. ${description}`}
    >
      <PlaneBackdrop range={range} />

      {abcComplete ? (
        <PlottedTriangle points={abc} range={range} variant="source" labels={TRIANGLE_LABELS} />
      ) : (
        <PartialPoints points={abc} labels={TRIANGLE_LABELS} variant="source" range={range} />
      )}

      {imageComplete ? (
        <PlottedTriangle
          points={image}
          range={range}
          variant="target"
          labels={IMAGE_LABELS}
          className={correct ? 'is-solved' : ''}
        />
      ) : (
        <PartialPoints points={image} labels={IMAGE_LABELS} variant="target" range={range} />
      )}
    </svg>
  );
}
