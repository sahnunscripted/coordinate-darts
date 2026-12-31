// SPDX-License-Identifier: Apache-2.0

const PARTICLE_COUNT = 10;

/** Short-lived ring, flash and confetti shown where a balloon popped. */
export default function PopSvgAnimation({ cx, cy, unit, color }) {
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, index) => {
    const angle =
      (index / PARTICLE_COUNT) * Math.PI * 2 + (index % 2 === 0 ? -0.22 : 0.24);
    const distance = (0.78 + (index % 3) * 0.24) * unit;
    return {
      id: index,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance,
      radius: Math.max(2.4, (0.085 - (index % 3) * 0.017) * unit),
      delay: (index % 3) * 14,
      fill: index % 2 === 0 ? color.base : color.light,
    };
  });

  return (
    <g
      className="pop-svg-animation"
      transform={`translate(${cx} ${cy})`}
      pointerEvents="none"
      aria-hidden="true"
    >
      <circle
        className="pop-svg-animation__ring"
        r={Math.max(22, unit * 0.62)}
        stroke={color.light}
      />
      <circle
        className="pop-svg-animation__flash"
        r={Math.max(10, unit * 0.3)}
        fill={color.light}
      />
      {particles.map((particle) => (
        <circle
          key={particle.id}
          className="pop-svg-animation__particle"
          r={particle.radius}
          fill={particle.fill}
          style={{
            '--dx': `${particle.dx}px`,
            '--dy': `${particle.dy}px`,
            animationDelay: `${particle.delay}ms`,
          }}
        />
      ))}
    </g>
  );
}
