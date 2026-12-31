// SPDX-License-Identifier: Apache-2.0

import { POINTS_PER_POP } from '../lib/constants';
import { formatPoint } from '../lib/game';

function describe(tone, balloon, streak, flying) {
  if (flying) {
    return {
      title: 'Dart in flight…',
      detail: 'The result will be announced when it lands.',
    };
  }
  if (tone === 'hit') {
    return {
      title: 'HIT!',
      detail:
        streak > 1
          ? `+${POINTS_PER_POP} points · ${streak} in a row`
          : `+${POINTS_PER_POP} points`,
    };
  }
  if (tone === 'miss') {
    return {
      title: 'Miss',
      detail: balloon
        ? 'The balloon is still on the board — try again.'
        : 'No balloon popped — try again.',
    };
  }
  return {
    title: 'Pop the balloon!',
    detail: balloon
      ? 'Read its position on the grid, then enter the coordinates and throw.'
      : 'Get ready…',
  };
}

function ToneIcon({ tone }) {
  const shared = {
    viewBox: '0 0 24 24',
    width: 24,
    height: 24,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };

  if (tone === 'hit') {
    return (
      <svg {...shared}>
        <path
          d="M12 2.3l2.35 6.05 6.3.55-4.75 4.15 1.4 6.2L12 15.95 6.7 19.25l1.4-6.2L3.35 8.9l6.3-.55z"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (tone === 'miss') {
    return (
      <svg {...shared}>
        <path d="M3 8.5h10.2a2.7 2.7 0 1 0-2.6-3.5" />
        <path d="M3 12.5h15a2.9 2.9 0 1 1-2.8 3.5" />
        <path d="M4.5 16.5h4.6" />
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="2.9" />
      <path d="M12 2.2v3.4M12 18.4v3.4M2.2 12h3.4M18.4 12h3.4" />
    </svg>
  );
}

/**
 * The feedback box above the board. It says "HIT!" after a pop and
 * "Miss" after a whiff, and prompts for a throw while idle.
 * `stamp` changes on every throw so the entry animation replays.
 */
export default function FeedbackBox({ tone, balloon, streak, stamp, flying }) {
  const { title, detail } = describe(tone, balloon, streak, flying);

  return (
    <div
      className={`feedback-box feedback-box--${tone}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="feedback-box__icon" aria-hidden="true">
        <ToneIcon tone={tone} />
      </span>
      <div className="feedback-box__body" key={stamp}>
        <p className="feedback-box__title">{title}</p>
        <p className="feedback-box__detail">{detail}</p>
        {balloon && !flying && (
          <p className="sr-only">{`Balloon is at ${formatPoint(balloon.x, balloon.y)}.`}</p>
        )}
      </div>
    </div>
  );
}
