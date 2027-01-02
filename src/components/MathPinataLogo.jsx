// SPDX-License-Identifier: Apache-2.0

import { useId } from 'react';

const STAR_PATH =
  'M24 10.5 27.76 19.32 37.31 20.17 30.09 26.48 32.23 35.83 24 30.9 15.77 35.83 17.91 26.48 10.69 20.17 20.24 19.32Z';

/** Math Pinata app logo: a striped piñata star bursting with math-y confetti. */
export default function MathPinataLogo() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradientId = `pinata-bg-${uid}`;
  const clipId = `pinata-star-${uid}`;

  return (
    <span className="brand-heading brand-heading-pinata" aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a1b63" />
            <stop offset="100%" stopColor="#150b2a" />
          </linearGradient>
          <clipPath id={clipId}>
            <path d={STAR_PATH} />
          </clipPath>
        </defs>
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="14"
          fill={`url(#${gradientId})`}
          stroke="rgba(255, 158, 214, 0.5)"
        />
        <path
          d="M24 4.2V10.8"
          stroke="#ffd98a"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <g clipPath={`url(#${clipId})`}>
          <rect x="8" y="8" width="32" height="8.8" fill="#ff5c9a" />
          <rect x="8" y="16.8" width="32" height="6.6" fill="#ffcf4a" />
          <rect x="8" y="23.4" width="32" height="6.8" fill="#34d67a" />
          <rect x="8" y="30.2" width="32" height="10" fill="#7fa8ff" />
        </g>
        <path
          d={STAR_PATH}
          fill="none"
          stroke="rgba(255, 255, 255, 0.55)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24.5" r="5" fill="rgba(8, 16, 32, 0.72)" />
        <path
          d="M24 21.3V27.7M20.8 24.5H27.2"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="9.5" cy="12.5" r="1.3" fill="#7cc7ff" />
        <circle cx="38.5" cy="11.5" r="1.2" fill="#ffd166" />
        <path d="M9 34.2 11.4 36.6 9 39 6.6 36.6Z" fill="#34d67a" />
        <rect
          x="37"
          y="35"
          width="2.6"
          height="2.6"
          rx="0.7"
          fill="#ff7aa8"
          transform="rotate(24 38.3 36.3)"
        />
      </svg>
    </span>
  );
}
