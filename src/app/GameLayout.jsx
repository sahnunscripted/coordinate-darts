// SPDX-License-Identifier: Apache-2.0

import { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import MathPinataLogo from '../components/MathPinataLogo';
import { gamePath } from './routePaths';

/** Shared shell for every game: game header, controls slot, game-specific tabs and outlet. */
export default function GameLayout({ game }) {
  const [controlsHost, setControlsHost] = useState(null);
  const Logo = game.logo ?? MathPinataLogo;
  const tabs = game.tabs ?? [];
  const showGameTabs = tabs.length > 1;

  return (
    <>
      <header className="topbar game-header">
        <div className="brand">
          <Logo />
          <div>
            <h1>
              {game.heading.lead}{' '}
              <span className="brand-accent">{game.heading.accent}</span>
            </h1>
            <p>{game.subtitle}</p>
          </div>
        </div>
        <div className="topbar-controls" ref={setControlsHost} />
      </header>

      {showGameTabs && (
        <nav className="game-tabs" aria-label={`${game.title} game tabs`}>
          {tabs.map((tab) => (
            <NavLink
              key={tab.id}
              id={tab.id}
              to={gamePath(game.id, tab.path)}
              end={!tab.path}
              className={({ isActive }) => `game-tab${isActive ? ' is-active' : ''}`}
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
      )}

      <Outlet context={{ controlsHost }} />
    </>
  );
}
