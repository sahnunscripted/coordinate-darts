// SPDX-License-Identifier: Apache-2.0

import { Link } from 'react-router-dom';
import GameThumbnail from '../components/GameThumbnail';
import { GAME_REGISTRY } from '../games/gameRegistry';
import { gamePath } from '../app/routePaths';

export default function GameSelectionDashboard() {
  return (
    <>
      <div className="page-intro">
        <h1>
          Choose a <span className="brand-accent">Game</span>
        </h1>
        <p>Two coordinate-plane games and a practice set. Pick one to play.</p>
      </div>

      <div className="game-grid">
        {GAME_REGISTRY.map((game, index) => (
          <Link key={game.id} className="game-card" to={gamePath(game.id)}>
            <div className="game-card-thumb">
              <GameThumbnail game={game} />
            </div>
            <div className="game-card-body">
              <span className="eyebrow">Game {String(index + 1).padStart(2, '0')}</span>
              <h2 className="game-card-title">{game.title}</h2>
              <p className="game-card-desc">{game.description}</p>
              <ul className="game-card-tags" aria-label={`${game.title} skills`}>
                {game.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
              <span className="button button-primary game-card-cta">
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
          </Link>
        ))}
      </div>
    </>
  );
}
