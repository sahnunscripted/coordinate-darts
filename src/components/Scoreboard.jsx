// SPDX-License-Identifier: Apache-2.0

import { POINTS_PER_POP } from '../lib/constants';

/**
 * Score hero, accuracy stats, and the New game button. Shared by both games;
 * the labels and footer note can be tailored per game.
 */
export default function Scoreboard({
  score,
  highScore,
  hits,
  misses,
  streak,
  onNewGame,
  hitsLabel = 'Hits',
  note,
}) {
  const attempts = hits + misses;
  const accuracy = attempts === 0 ? null : Math.round((hits / attempts) * 100);

  const stats = [
    { label: 'Accuracy', value: accuracy === null ? '—' : `${accuracy}%` },
    { label: 'Streak', value: streak > 0 ? `${streak}` : '—' },
    { label: hitsLabel, value: hits },
    { label: 'Misses', value: misses },
  ];

  return (
    <section className="scoreboard" aria-label="Scoreboard">
      <div className="scoreboard__hero">
        <span className="eyebrow">Score</span>
        <strong key={score} className="scoreboard__score">
          {score}
        </strong>
        <span className="scoreboard__best">
          Best <b>{highScore}</b>
        </span>
      </div>

      <dl className="scoreboard__stats">
        {stats.map((stat) => (
          <div key={stat.label} className="stat">
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
          </div>
        ))}
      </dl>

      <button type="button" className="button" onClick={onNewGame}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
          <path d="M3.5 4.5v4h4" />
        </svg>
        New game
      </button>

      <p className="scoreboard__note">
        {note ??
          `Each balloon is worth ${POINTS_PER_POP} points. Your progress is saved on this device.`}
      </p>
    </section>
  );
}
