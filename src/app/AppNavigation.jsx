// SPDX-License-Identifier: Apache-2.0

import { Link, useLocation } from 'react-router-dom';
import { SHOW_ABOUT_PAGE, SHOW_GAMES_TAB } from '../lib/constants';
import { ROUTE_PATHS } from './routePaths';

const NAVIGATION_ITEMS = [
  ...(SHOW_GAMES_TAB
    ? [
        {
          id: 'choose-game-dashboard-nav-link',
          label: 'Games',
          to: ROUTE_PATHS.chooseGameDashboard,
          isActive: (pathname) => pathname === '/' || pathname.startsWith('/games/'),
        },
      ]
    : []),
  ...(SHOW_ABOUT_PAGE
    ? [
        {
          id: 'about-page-nav-link',
          label: 'About',
          to: ROUTE_PATHS.aboutPage,
          isActive: (pathname) => pathname === '/about' || pathname.startsWith('/about/'),
        },
      ]
    : []),
];

/** App-wide primary navigation, shared by every route. Hidden when empty. */
export default function AppNavigation() {
  const { pathname } = useLocation();

  if (NAVIGATION_ITEMS.length === 0) return null;

  return (
    <nav className="site-nav" aria-label="Primary">
      {NAVIGATION_ITEMS.map((item) => {
        const active = item.isActive(pathname);
        return (
          <Link
            key={item.id}
            id={item.id}
            className={`site-nav-link${active ? ' is-active' : ''}`}
            to={item.to}
            aria-current={active ? 'page' : undefined}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
