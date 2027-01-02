// SPDX-License-Identifier: Apache-2.0

// Route ids are tied to the page or layout component they render.
export const ROUTE_IDS = {
  appLayout: 'app-layout',
  chooseGameDashboard: 'choose-game-dashboard',
  aboutPage: 'about-page',
  notFoundPage: 'not-found-page',
};

export const ROUTE_PATHS = {
  chooseGameDashboard: '/',
  aboutPage: '/about',
};

/** Build the URL for a game or one of its game-specific tabs. */
export function gamePath(gameId, tabPath = '') {
  return tabPath ? `/games/${gameId}/${tabPath}` : `/games/${gameId}`;
}
