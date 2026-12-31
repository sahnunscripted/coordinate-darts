// SPDX-License-Identifier: Apache-2.0

// The dart is drawn with its tip at the origin and its tail along the local
// +x axis. Rotated 38° clockwise, the tail points down-right, so the dart
// flies in from the lower-right along its own axis.
const DART_ANGLE_DEG = 38;
const DART_ANGLE = (DART_ANGLE_DEG * Math.PI) / 180;
const FLIGHT_DISTANCE = 360;

/**
 * A dart whose tip lands exactly on (cx, cy). It starts FLIGHT_DISTANCE SVG
 * units back along its flight axis and glides in over `durationMs` (1600ms
 * by default), so the caller can resolve hit/miss when it lands. Once landed
 * it stays stuck in the board.
 */
export default function Dart({ cx, cy, durationMs = 1600 }) {
  const fromX = cx + Math.cos(DART_ANGLE) * FLIGHT_DISTANCE;
  const fromY = cy + Math.sin(DART_ANGLE) * FLIGHT_DISTANCE;

  return (
    <g
      className="dart"
      style={{
        '--dart-from-x': `${fromX - cx}px`,
        '--dart-from-y': `${fromY - cy}px`,
        '--dart-flight-duration': `${durationMs}ms`,
      }}
      pointerEvents="none"
      aria-hidden="true"
    >
      <g transform={`translate(${cx} ${cy}) rotate(${DART_ANGLE_DEG})`}>
        <g className="dart__body">
          <path d="M0 0 L13 -3.3 L13 3.3 Z" fill="#eef4fd" />
          <path d="M0 0 L13 -3.3 L13 -0.8 Z" fill="#ffffff" opacity="0.65" />
          <rect x="12" y="-3.7" width="17" height="7.4" rx="3.4" fill="#f4b63f" />
          <rect x="14" y="-1.25" width="12" height="2.5" rx="1.25" fill="rgba(255, 255, 255, 0.4)" />
          <rect x="29" y="-1.9" width="17" height="3.8" rx="1.9" fill="#b7c6dd" />
          <path d="M45 -1.7 L61 -9.5 L61 0.4 L51 1 Z" fill="#63bdff" />
          <path d="M45 1.7 L61 9.5 L61 0.4 L51 -1 Z" fill="#2f8be6" />
        </g>
      </g>
    </g>
  );
}
