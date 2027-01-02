// SPDX-License-Identifier: Apache-2.0

import { createBrowserRouter } from 'react-router-dom';
import AppLayout from './AppLayout';
import GameLayout from './GameLayout';
import AboutPage from '../pages/AboutPage';
import GameSelectionDashboard from '../pages/GameSelectionDashboard';
import NotFoundPage from '../pages/NotFoundPage';
import { GAME_REGISTRY } from '../games/gameRegistry';
import { SHOW_ABOUT_PAGE } from '../lib/constants';
import { ROUTE_IDS } from './routePaths';

function buildGameRoute(game) {
  const GameComponent = game.Component;
  const tabs = game.tabs ?? [];
  const [mainTab, ...additionalTabs] = tabs;
  const mainTabId = mainTab ? mainTab.id : `${game.id}-play-page`;

  return {
    id: `${game.id}-game-page`,
    path: `games/${game.id}`,
    element: <GameLayout game={game} />,
    children: [
      {
        id: mainTabId,
        index: true,
        element: <GameComponent />,
      },
      ...additionalTabs
        .filter((tab) => tab.Component && tab.path)
        .map((tab) => {
          const TabComponent = tab.Component;
          return {
            id: tab.id,
            path: tab.path,
            element: <TabComponent />,
          };
        }),
    ],
  };
}

// The route tree covers every app page, not just games: the shared layout,
// choose-game dashboard, generated game routes, app-wide About and 404.
export const appRoutes = [
  {
    id: ROUTE_IDS.appLayout,
    path: '/',
    element: <AppLayout />,
    children: [
      {
        id: ROUTE_IDS.chooseGameDashboard,
        index: true,
        element: <GameSelectionDashboard />,
      },
      ...GAME_REGISTRY.map(buildGameRoute),
      ...(SHOW_ABOUT_PAGE
        ? [
            {
              id: ROUTE_IDS.aboutPage,
              path: 'about',
              element: <AboutPage />,
            },
          ]
        : []),
      {
        id: ROUTE_IDS.notFoundPage,
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
];

export const router = createBrowserRouter(appRoutes);
