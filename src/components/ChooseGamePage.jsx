// SPDX-License-Identifier: Apache-2.0

import BrandHeading from './BrandHeading';
import {
  DartsThumbnail,
  PracticeThumbnail,
  TransformThumbnail,
} from './GameThumbnails';

const GAMES = [
  {
    id: 'coordinate-darts',
    href: '#/coordinate-darts',
    index: '01',
    title: 'Coordinate Darts',
    description:
      'Pop balloons by reading their coordinates on the grid. Every balloon sits on a grid intersection — type its ordered pair and throw a dart.',
    tags: ['Ordered pairs', '±5 and ±10 grids', 'Slow-motion darts'],
    cta: 'Play Coordinate Darts',
    Thumbnail: DartsThumbnail,
  },
  {
    id: 'transformation-wizard',
    href: '#/transformation-wizard',
    index: '02',
    title: 'Transformation Wizard',
    description:
      'Match scalene triangles on the coordinate plane. Pick the transformation type, then the exact details, and watch the triangle transform onto the dashed outline.',
    tags: ['Reflection', 'Translation', 'Rotation', 'Dilation'],
    cta: 'Play Transformation Wizard',
    Thumbnail: TransformThumbnail,
  },
  {
    id: 'transformations-practice',
    href: '#/transformations-practice',
    index: '03',
    title: '30m Transformations Practice Set',
    description:
      'A 30-minute practice set: explain translation in your own words, relate translation to transformation, then plot an isosceles right triangle in quadrant 1 and reflect it across the Y axis.',
    tags: ['Translation', 'Isosceles right triangles', 'Reflection'],
    cta: 'Start the practice set',
    Thumbnail: PracticeThumbnail,
  },
];

export default function ChooseGamePage() {
  return (
    <div className="app">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="topbar">
        <div className="brand">
          <BrandHeading />
          <div>
            <h1>
              Choose a <span className="brand__accent">Game</span>
            </h1>
            <p>Two coordinate-plane challenges. Pick one to play.</p>
          </div>
        </div>
      </header>

      <main id="main" className="main" tabIndex={-1}>
        <div className="game-grid">
          {GAMES.map((game) => (
            <a key={game.id} className="game-card" href={game.href}>
              <div className="game-card__thumb">
                <game.Thumbnail />
              </div>
              <div className="game-card__body">
                <span className="eyebrow">Game {game.index}</span>
                <h2 className="game-card__title">{game.title}</h2>
                <p className="game-card__desc">{game.description}</p>
                <ul className="game-card__tags" aria-label={`${game.title} skills`}>
                  {game.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <span className="button button--primary game-card__cta">
                  {game.cta}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h13" />
                    <path d="M12.5 6.5 18 12l-5.5 5.5" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
