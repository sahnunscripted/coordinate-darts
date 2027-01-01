// SPDX-License-Identifier: Apache-2.0

import { useEffect, useState } from 'react';
import ChooseGamePage from './components/ChooseGamePage';
import CoordinateDarts from './components/CoordinateDarts';
import TransformationsPracticeSet from './components/TransformationsPracticeSet';
import TransformationWizard from './components/TransformationWizard';

const GAME_ROUTES = {
  'coordinate-darts': CoordinateDarts,
  'transformation-wizard': TransformationWizard,
  'transformations-practice': TransformationsPracticeSet,
};

// Hash routes (#/coordinate-darts, #/transformation-wizard,
// #/transformations-practice) keep the current page in the URL so browser
// back/forward and direct links work.
function readRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  return GAME_ROUTES[hash] ? hash : 'picker';
}

export default function App() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  if (route === 'picker') return <ChooseGamePage />;

  const Game = GAME_ROUTES[route];
  return <Game />;
}
